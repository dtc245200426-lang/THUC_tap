import { Product } from "./product";
import { ProductRepository } from "./product-repository";
import { CacheStore } from "../cache/cache-store";

const PRODUCT_TTL = 3600;
const NULL_TTL = 60;

export class ProductService {
    private readonly inFlight =
        new Map<string, Promise<Product | null>>();

    constructor(
        private readonly repository: ProductRepository,
        private readonly cache: CacheStore
    ) {}

    async getProductDetails(
        productId: number
    ): Promise<Product | null> {

        if (
            !Number.isInteger(productId) ||
            productId <= 0 ||
            productId > 2147483647
        ) {
            throw new Error("Invalid product ID");
        }

        const key = `product:${productId}`;

        try {
            const cached = await this.cache.get(key);

            if (cached !== null) {
                const product = JSON.parse(cached) as Product | null;

                if (product === null) {
                    console.log(`NEGATIVE CACHE HIT: ${key}`);
                    return null;
                }

                if (product.id === productId) {
                    console.log(`CACHE HIT: ${key}`);
                    return product;
                }
            }
        } catch {
            console.warn(`Cache read failed: ${key}`);
        }

        console.log(`CACHE MISS: ${key}`);

        const existingRequest = this.inFlight.get(key);

        if (existingRequest) {
            console.log(`SINGLE FLIGHT: ${key}`);
            return existingRequest;
        }

        const request = this.loadFromDatabase(
            productId,
            key
        );

        this.inFlight.set(key, request);

        try {
            return await request;
        } finally {
            this.inFlight.delete(key);
        }
    }

    private async loadFromDatabase(
        productId: number,
        key: string
    ): Promise<Product | null> {

        console.log(`DATABASE QUERY: ${productId}`);

        const product = await this.repository.findById(
            productId
        );

        const ttl = product === null
            ? NULL_TTL
            : PRODUCT_TTL;

        try {
            await this.cache.set(
                key,
                JSON.stringify(product),
                ttl
            );

            console.log(`CACHE SET: ${key}, TTL=${ttl}`);
        } catch {
            console.warn(`Cache write failed: ${key}`);
        }

        return product;
    }

    async updateProductPrice(
        productId: number,
        price: number
    ): Promise<boolean> {

        if (
            !Number.isInteger(price) ||
            price < 0 ||
            price > 2147483647
        ) {
            throw new Error("Invalid product price");
        }

        const updated = await this.repository.updatePrice(
            productId,
            price
        );

        if (updated) {
            const key = `product:${productId}`;

            await this.cache.delete(key);

            console.log(`CACHE INVALIDATED: ${key}`);
        }

        return updated;
    }
}
