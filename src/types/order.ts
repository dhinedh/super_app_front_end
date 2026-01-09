export interface Order {
  id: number;
  productId: number;
  status: OrderStatus;
  quantity: number;
  orderedAt: string;
  deliveredAt?: string;
  cancelledAt?: string;
}

export enum OrderStatus {
  InProgress = 'In-Progress',
  Delivered = 'Delivered',
  Cancelled = 'Cancelled',
}
