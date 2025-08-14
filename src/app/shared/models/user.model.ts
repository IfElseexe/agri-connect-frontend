export interface User {
  id: string;
  name: string;
  email: string;
  role: 'farmer' | 'buyer' | 'admin'; // Enforce specific roles
  createdAt: Date;
}