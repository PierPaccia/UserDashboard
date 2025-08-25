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
        if (!product || typeof product.id !== "string") return;
        const normProduct = { ...product, price: Number(product.price) || 0 };
        const normQty = Math.max(1, Number(qty) || 1);

        const current = (get().cart?.items ?? [])
          .filter((it) => it && it.product && typeof it.product.id === "string")
          .map((it) => ({
            product: { ...it.product, price: Number(it.product.price) || 0 },
            qty: Math.max(1, Number(it.qty) || 1),
          }));

        const idx = current.findIndex((it) => it.product.id === normProduct.id);
        const nextItems =
          idx >= 0
            ? current.map((it, i) =>
                i === idx ? { ...it, qty: it.qty + normQty } : it
              )
            : [...current, { product: normProduct, qty: normQty }];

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
