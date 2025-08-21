"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import type { User } from "@/types/user";
import type { Product } from "@/types/product";
import type { Cart } from "@/types/cart";

type StoreState = {
  user: User | null;
  cart: Cart;

  setUser: (u: User) => void;
  logout: () => void;

  addToCart: (p: Product, qty?: number) => void;
  removeFromCart: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  clearCart: () => void;

  toggleFavorite: (productId: string) => void;
  checkoutMock: () => void;
};

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
 
      user: null,
      cart: { items: [] },

  
      setUser: (u) => set({ user: u, cart: u.currentCart ?? { items: [] } }),
      logout: () => set({ user: null, cart: { items: [] } }),

   
      addToCart: (product, qty = 1) => {
        const items = get().cart.items;
        const idx = items.findIndex((it) => it.product.id === product.id);
        const nextItems =
          idx >= 0
            ? items.map((it, i) =>
                i === idx ? { ...it, qty: it.qty + qty } : it
              )
            : [...items, { product, qty }];
        set({ cart: { items: nextItems } });
      },

      removeFromCart: (productId) => {
        set({
          cart: {
            items: get().cart.items.filter((it) => it.product.id !== productId),
          },
        });
      },

      setQty: (productId, qty) => {
        if (qty <= 0) {
          set({
            cart: {
              items: get().cart.items.filter(
                (it) => it.product.id !== productId
              ),
            },
          });
          return;
        }
        set({
          cart: {
            items: get().cart.items.map((it) =>
              it.product.id === productId ? { ...it, qty } : it
            ),
          },
        });
      },

      clearCart: () => set({ cart: { items: [] } }),

  
      toggleFavorite: (productId) => {
        const user = get().user;
        if (!user) return;
        const favorites = user.favorites ?? [];
        const isFav = favorites.includes(productId);
        const nextFavs = isFav
          ? favorites.filter((id) => id !== productId)
          : [...favorites, productId];
        set({ user: { ...user, favorites: nextFavs } });
      },

  
      checkoutMock: () => {
        const { user, cart } = get();
        if (!user || cart.items.length === 0) return;

        const total = cart.items.reduce(
          (sum, it) => sum + it.product.price * it.qty,
          0
        );

        const newOrder = {
          id: `ord_${Date.now()}`,
          items: cart.items,
          total,
          createdAt: new Date().toISOString(),
        };

        set({
          user: {
            ...user,
            orders: [newOrder, ...(user.orders ?? [])],
            currentCart: { items: [] },
          },
          cart: { items: [] },
        });
      },
    }),
    {
      name: "app-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ user: s.user, cart: s.cart }),
    }
  )
);
