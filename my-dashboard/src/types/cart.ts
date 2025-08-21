import type { Product } from "./product";

export type CartItem = {
  product: Product; // l'intero prodotto
  qty: number;      // quantità nel carrello
};

export type Cart = {
  items: CartItem[]; // array di righe carrello
};
