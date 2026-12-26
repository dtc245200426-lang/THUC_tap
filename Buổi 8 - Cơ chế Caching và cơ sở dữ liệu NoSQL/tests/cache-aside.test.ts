import { test } from "node:test";
import assert from "node:assert/strict";

import { CacheStore } from "../src/cache/cache-store";
import { Product } from "../src/products/product";
import { ProductRepository } from "../src/products/product-repository";
import { ProductService } from "../src/products/product-service";

class MemoryCache implements CacheStore {
    private now = 0;

    private readonly entries = new Map<
        string,
        { value: string; expiresAt: number }
    >();

    async get(key: string): Promise<string | null> {
        const entry = this.entries.get(key);

        if (!entry) {
            return null;
        }

        if (entry.expiresAt <= this.now) {
            this.entries.delete(key);
            return null;
        }

        return entry.value;
    }

    async set(
        key: string,
        value: string,
        ttlSeconds: number
    ): Promise<void> {
        this.entries.set(key, {
            value,
            expiresAt: this.now + ttlSeconds
        });
    }

    async delete(key: string): Promise<void> {
        this.entries.delete(key);
    }

    getTTL(key: string): number | null {
        const entry = this.entries.get(key);

        return entry
            ? Math.max(0, entry.expiresAt - this.now)
            : null;
    }

    advanceTime(seconds: number): void {
        this.now += seconds;
    }
}

class FakeProductRepository implements ProductRepository {
    findCalls = 0;
    failNext = false;
    delayMs = 0;

    private readonly products = new Map<number, Product>([
        [1, {
            id: 1,
            name: "Laptop",
            description: "Laptop for work",
            price: 18000000,
            stockQuantity: 20
        }]
    ]);

    async findById(id: number): Promise<Product | null> {
        this.findCalls++;

        if (this.failNext) {
            this.failNext = false;
            throw new Error("Database unavailable");
        }

        if (this.delayMs > 0) {
            await new Promise(resolve =>
                setTimeout(resolve, this.delayMs)
            );
        }

        const product = this.products.get(id);

        return product ? { ...product } : null;
    }

    async updatePrice(
        id: number,
        price: number
    ): Promise<boolean> {
        const product = this.products.get(id);

        if (!product) {
            return false;
        }

        product.price = price;

        return true;
    }
}

function createFixture() {
    const cache = new MemoryCache();
    const repository = new FakeProductRepository();

    const service = new ProductService(
        repository,
        cache
    );

    return { cache, repository, service };
}

test("TC01 - Cache miss loads product and sets TTL", async () => {
    // Arrange
    const { cache, repository, service } = createFixture();

    // Act
    const product = await service.getProductDetails(1);

    // Assert
    assert.equal(product?.name, "Laptop");
    assert.equal(repository.findCalls, 1);
    assert.equal(cache.getTTL("product:1"), 3600);
    assert.ok(await cache.get("product:1"));
});

test("TC02 - Cache hit avoids database query", async () => {
    // Arrange
    const { repository, service } = createFixture();

    await service.getProductDetails(1);

    // Act
    const product = await service.getProductDetails(1);

    // Assert
    assert.equal(product?.name, "Laptop");
    assert.equal(repository.findCalls, 1);
});

test("TC03 - Prevent cache penetration", async () => {
    // Arrange
    const { cache, repository, service } = createFixture();

    // Act
    const first = await service.getProductDetails(9999);
    const second = await service.getProductDetails(9999);

    // Assert
    assert.equal(first, null);
    assert.equal(second, null);
    assert.equal(repository.findCalls, 1);
    assert.equal(await cache.get("product:9999"), "null");
    assert.equal(cache.getTTL("product:9999"), 60);
});

test("TC04 - Query database after null cache expires", async () => {
    // Arrange
    const { cache, repository, service } = createFixture();

    await service.getProductDetails(9999);
    cache.advanceTime(61);

    // Act
    await service.getProductDetails(9999);

    // Assert
    assert.equal(repository.findCalls, 2);
});

test("TC05 - Reload expired product cache", async () => {
    // Arrange
    const { cache, repository, service } = createFixture();

    await service.getProductDetails(1);
    cache.advanceTime(3601);

    // Act
    await service.getProductDetails(1);

    // Assert
    assert.equal(repository.findCalls, 2);
    assert.equal(cache.getTTL("product:1"), 3600);
});

test("TC06 - Reject invalid product ID", async () => {
    // Arrange
    const { repository, service } = createFixture();

    // Act and Assert
    await assert.rejects(
        () => service.getProductDetails(-9999),
        /Invalid product ID/
    );

    assert.equal(repository.findCalls, 0);
});

test("TC07 - Single Flight prevents duplicate queries", async () => {
    // Arrange
    const { repository, service } = createFixture();

    repository.delayMs = 20;

    // Act
    const results = await Promise.all(
        Array.from(
            { length: 10 },
            () => service.getProductDetails(1)
        )
    );

    // Assert
    assert.equal(repository.findCalls, 1);
    assert.equal(results.length, 10);

    for (const product of results) {
        assert.equal(product?.id, 1);
    }
});

test("TC08 - Invalidate cache after product update", async () => {
    // Arrange
    const { cache, repository, service } = createFixture();

    await service.getProductDetails(1);

    // Act
    const updated = await service.updateProductPrice(
        1,
        19000000
    );

    // Assert
    assert.equal(updated, true);
    assert.equal(await cache.get("product:1"), null);

    const product = await service.getProductDetails(1);

    assert.equal(product?.price, 19000000);
    assert.equal(repository.findCalls, 2);
});

test("TC09 - Reject invalid product price", async () => {
    // Arrange
    const { service } = createFixture();

    // Act and Assert
    await assert.rejects(
        () => service.updateProductPrice(1, -1000),
        /Invalid product price/
    );
});

test("TC10 - Do not cache database errors", async () => {
    // Arrange
    const { cache, repository, service } = createFixture();

    repository.failNext = true;

    // Act and Assert
    await assert.rejects(
        () => service.getProductDetails(1),
        /Database unavailable/
    );

    assert.equal(await cache.get("product:1"), null);

    const product = await service.getProductDetails(1);

    assert.equal(product?.id, 1);
    assert.equal(repository.findCalls, 2);
});
