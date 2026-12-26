import { Pool } from "pg";
import { Product } from "./product";

export interface ProductRepository {
    findById(id: number): Promise<Product | null>;

    updatePrice(id: number, price: number): Promise<boolean>;
}

export class PostgresProductRepository
    implements ProductRepository {

    constructor(private readonly pool: Pool) {}

    async findById(id: number): Promise<Product | null> {
        const result = await this.pool.query(
            `SELECT id, name, description, price,
                    stock_quantity
             FROM products
             WHERE id = $1`,
            [id]
        );

        if (result.rows.length === 0) {
            return null;
        }

        const row = result.rows[0];

        return {
            id: Number(row.id),
            name: row.name,
            description: row.description,
            price: Number(row.price),
            stockQuantity: Number(row.stock_quantity)
        };
    }

    async updatePrice(
        id: number,
        price: number
    ): Promise<boolean> {
        const result = await this.pool.query(
            `UPDATE products
             SET price = $1,
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $2`,
            [price, id]
        );

        return (result.rowCount ?? 0) > 0;
    }
}
