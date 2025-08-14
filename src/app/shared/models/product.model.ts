export interface Product {
  id: string;
  name: string;
  price: number;
  farmerId: string; // Linked to User
  quantity: number;
  category: 'vegetables' | 'fruits' | 'grains';
  imageUrl?: string; // Optional product image
}