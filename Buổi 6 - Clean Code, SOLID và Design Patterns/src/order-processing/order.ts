export interface OrderItem {
    productName: string;
    price: number;
    quantity: number;
}

export interface Order {
    id: number;
    userEmail: string;
    items: OrderItem[];
    totalPrice: number;
}