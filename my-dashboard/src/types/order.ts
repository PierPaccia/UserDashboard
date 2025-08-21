import type { CartItem } from "./cart";

export type Order = {
  id: string;           // es. "ord_001"
  items: CartItem[];    // cosa è stato acquistato
  total: number;        // totale calcolato al checkout
  createdAt: string;    // ISO date (es. new Date().toISOString())
};
