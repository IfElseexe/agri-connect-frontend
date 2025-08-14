export interface Order {
  id: string;
  productId: string; // Linked to Product
  buyerId: string;  // Linked to User
  quantity: number;
  status: 'pending' | 'shipped' | 'delivered' | 'cancelled';
  orderDate: Date;
}