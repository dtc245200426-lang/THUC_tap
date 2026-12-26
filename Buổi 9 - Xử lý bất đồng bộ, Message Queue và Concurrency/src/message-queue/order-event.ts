export interface OrderCreatedEvent {
    eventId: string;
    eventType: "OrderCreated";
    orderId: string;
    productId: number;
    quantity: number;
    customerEmail: string;
    totalAmount: number;
    createdAt: string;
}
