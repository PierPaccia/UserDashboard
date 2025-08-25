"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/state/useStore";
import { Button } from "@/components/ui/Button";
import Snackbar from "@/components/ui/Snackbar";
import type { Product } from "@/types/product";

type Props = { product: Product };

const CATEGORIES = [
  { label: "Donna", api: "women's clothing" },
  { label: "Uomo", api: "men's clothing" },
  { label: "Gioielli", api: "jewelery" },
  { label: "Elettronica", api: "electronics" },
];

export default function ProductDetail({ product }: Props) {
  const addToCart = useStore((s) => s.addToCart);
  const toggleFavorite = useStore((s) => s.toggleFavorite);
  const user = useStore((s) => s.user);
  const cartItems = useStore((s) => s.cart.items);

  const router = useRouter();

  const [qty, setQty] = useState(1);
  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(null);
  const [snackOpen, setSnackOpen] = useState(false);
  const [snackMsg, setSnackMsg] = useState("");

  const categoryLabel =
    CATEGORIES.find((c) => c.api === product.category)?.label ??
    product.category ??
    "";

  const totalCount = useMemo(
    () =>
      Array.isArray(cartItems)
        ? cartItems.reduce((sum, it) => sum + (Number(it.qty) || 0), 0)
        : 0,
    [cartItems]
  );

  const isFav = !!user?.favorites?.includes(product.id);

  const onAdd = () => {
    addToCart(product, qty);
    const next = totalCount + qty;
    setSnackMsg(
      `Wow, hai ${next} articoli nel carrello. <a href="/cart" class="underline">Acquista</a>`
    );
    setSnackOpen(true);
  };

  const onFav = () => {
    if (!user) {
      setSnackMsg(
        `Per salvare i preferiti devi <a href="/login" class="underline">accedere</a>.`
      );
      setSnackOpen(true);
      return;
    }
    toggleFavorite(product.id);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <nav className="mb-4 text-sm text-zinc-600">
        <a href="/" className="hover:underline">
          Home
        </a>{" "}
        / 
        <a href="/products" className="hover:underline">
          Prodotti
        </a>{" "}
        /
        {product.category && (
          <>
            <a
              href={`/products?category=${encodeURIComponent(product.category)}`}
              className="hover:underline"
            >
              {categoryLabel}
            </a>{" "}
            /
          </>
        )}
        <span className="text-zinc-600">{product.name}</span>
      </nav>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
            <Image
              src={(product.image ?? "").trim() || "/placeholder.png"}
              alt={product.name || "Prodotto"}
              fill
              className="object-contain p-6"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            {(() => {
              const it = cartItems?.find((i) => i?.product?.id === product.id);
              const n = Number(it?.qty) || 0;
              return n > 0 ? (
                <span className="absolute right-3 top-3 rounded-full bg-blue-500/80 px-2 py-0.5 text-xs font-semibold text-white">
                  x{n} nel carrello
                </span>
              ) : null;
            })()}
          </div>
          {product.description && (
            <div className="prose prose-zinc mt-10 max-w-none">
              <h2 className="text-lg font-semibold">Descrizione</h2>
              <p className="mt-2">{product.description}</p>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="text-lg font-semibold text-zinc-900">
                {product.name || "Senza nome"}
              </h1>
            </div>

            <button
              onClick={onFav}
              aria-label={
                isFav ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"
              }
              className="rounded-full p-2 hover:bg-zinc-100"
              title={
                user
                  ? isFav
                    ? "Rimuovi dai preferiti"
                    : "Aggiungi ai preferiti"
                  : "Accedi per i preferiti"
              }
            >
              {isFav ? (
                <svg
                  className="size-6 text-rose-600"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 21s-7.5-4.5-9.75-9.75A5.25 5.25 0 0 1 12 5.25a5.25 5.25 0 0 1 9.75 6C19.5 16.5 12 21 12 21z" />
                </svg>
              ) : (
                <svg
                  className="size-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                  />
                </svg>
              )}
            </button>
          </div>

          <div className="mt-4 flex items-baseline justify-between">
            <p className="text-2xl font-bold">
              € {Number(product.price).toFixed(2)}
            </p>
          </div>

          <div className="mt-6">
            <label className="block text-xs font-medium text-zinc-600">
              COLORE
            </label>
            <div className="mt-2 flex gap-2">
              {["nero", "grigio"].map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={[
                    "h-8 w-8 rounded-full border",
                    c === "nero" ? "bg-black" : "bg-zinc-400",
                    color === c ? "ring-2 ring-black" : "",
                  ].join(" ")}
                  aria-label={`Colore ${c}`}
                  title={c}
                />
              ))}
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-xs font-medium text-zinc-600">
              TAGLIA
            </label>
            <div className="mt-2">
              <select
                value={size ?? ""}
                onChange={(e) => setSize(e.target.value || null)}
                className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
              >
                <option value="" disabled>
                  Seleziona
                </option>
                <option value="IT 42">IT 42</option>
                <option value="IT 44">IT 44</option>
                <option value="IT 46">IT 46</option>
              </select>
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-xs font-medium text-zinc-600">
              QUANTITÀ
            </label>
            <div className="mt-2 inline-flex items-center rounded-lg border border-zinc-300">
              <button
                className="px-3 py-2 hover:bg-zinc-50"
                aria-label="Diminuisci quantità"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <input
                inputMode="numeric"
                pattern="[0-9]*"
                className="w-14 border-x border-zinc-300 py-2 text-center text-sm"
                value={qty}
                onChange={(e) => {
                  const n = parseInt(
                    e.target.value.replace(/\D/g, "") || "0",
                    10
                  );
                  setQty(Math.max(1, n));
                }}
                aria-label="Quantità"
              />
              <button
                className="px-3 py-2 hover:bg-zinc-50"
                aria-label="Aumenta quantità"
                onClick={() => setQty((q) => q + 1)}
              >
                +
              </button>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <Button
              label="Aggiungi al carrello"
              onClick={onAdd}
              variant="primary"
              className="w-full"
            />
          </div>

          <ul className="mt-6 space-y-1 text-sm text-zinc-600">
            <li>• Spedizione gratuita sopra 180€</li>
            <li>• Reso facile entro 14 giorni</li>
            <li>• Assistenza clienti dedicata</li>
          </ul>
          <p className="mt-6 text-sm text-zinc-500">
            Nota: i blocchi relativi a <em>taglia</em> e <em>colore</em> sono
            inseriti unicamente a scopo dimostrativo, per rendere la pagina più
            realistica. In questo sito demo non è prevista la gestione di
            varianti: i prodotti sono mostrati in un’unica configurazione.
          </p>
        </div>
      </div>

      <Snackbar
        open={snackOpen}
        onClose={() => setSnackOpen(false)}
        message={snackMsg}
        autoHideMs={0}
      />
    </div>
  );
}
