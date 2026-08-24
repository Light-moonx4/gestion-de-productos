import { Category } from "./Category";

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  category: Category; 
  role: 'admin' | 'user';
}