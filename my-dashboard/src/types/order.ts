import type { CartItem } from "./cart";

export type Order = {
  id: string;            
  items: CartItem[];    
  total: number;       
  createdAt: string;   
};
