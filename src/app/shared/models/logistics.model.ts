export interface Logistics {
  orderId: string; // Linked to Order
  trackingNumber: string;
  carrier: 'fedex' | 'ups' | 'local';
  estimatedDelivery: Date;
}