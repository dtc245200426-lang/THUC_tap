export type OrderStatus = "PENDING" | "PAID" | "CANCELLED";

export interface Order {
    id: number;
    totalAmount: number;
    status: OrderStatus;
}

export interface CardDetails {
    token: string;
}