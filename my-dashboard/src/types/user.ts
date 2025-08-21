import type { Order } from "./order";
import type { Cart } from "./cart";

export type User = {
  id: string;
  username: string;
  email: string;
  phone: string;
  password: string;   // ⚠️ mock solo per esercizio
  orders: Order[];    // storico ordini
  currentCart: Cart;  // carrello attuale
  favorites: string[]; // ID dei prodotti preferiti
};
