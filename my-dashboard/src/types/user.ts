import type { Order } from "./order";
import type { Cart } from "./cart";

export type User = {
  id: string;
  username: string;
  email: string;
  phone: string;
  password: string;  
  orders: Order[];   
  currentCart: Cart; 
  favorites: string[]; 
};
