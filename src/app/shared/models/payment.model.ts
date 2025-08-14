export interface Payment {
  orderId: string; // Linked to Order
  amount: number;
  method: 'card' | 'bank' | 'mobile';
  status: 'pending' | 'completed' | 'failed';
  transactionDate: Date;
}