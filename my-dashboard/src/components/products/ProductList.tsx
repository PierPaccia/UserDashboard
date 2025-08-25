"use client";
import { useMemo, useState } from "react";
import type { Product } from "@/types/product";
import ProductCard from "./ProductCard";
import SearchInput from "@/components/ui/SearchInput";
import { useStore } from "@/state/useStore";

type Mode = "default" | "favorites";

export default function ProductList({
  products,
  mode = "default",
}: {
  products: Product[];
  mode?: Mode;
}) {
  const [q, setQ] = useState("");
  const user = useStore((s) => s.user);

  const base = useMemo(
    () => (Array.isArray(products) ? products : []),
    [products]
  );

  const list = useMemo(() => {
    if (mode !== "favorites") return base;
    const fav = new Set(user?.favorites ?? []);
    return base.filter((p) => fav.has(p.id));
  }, [base, mode, user?.favorites]);

  const filtered = useMemo(() => {
    const query = (q ?? "").toLowerCase();
    return list.filter((p) => (p?.name ?? "").toLowerCase().includes(query));
  }, [list, q]);

  const title = mode === "favorites" ? "Preferiti" : "Prodotti";
  const placeholder =
    mode === "favorites" ? "Cerca nei preferiti…" : "Cerca prodotti…";

  const isFavoritesEmpty =
    mode === "favorites" && (user ? list.length === 0 : true);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-xl font-semibold">{title}</h1>
        {mode === "favorites" ? (
          ""
        ) : (
          <SearchInput
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={placeholder}
            className="w-full max-w-xs rounded-md border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            aria-label="Cerca prodotti"
          />
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div
          className="mt-2 flex flex-col items-center text-center"
          aria-live="polite"
          role="status"
        >
          <figure className="mx-auto w-full max-w-3xl sm:max-w-2xl md:max-w-xl">
            <img
              src="/illustrations/NoResult.svg"
              alt="Nessun risultato trovato"
              className="block h-auto w-full"
            />
            <figcaption className="mt-2">
              <p className="text-sm text-zinc-600">
                {mode === "favorites"
                  ? user
                    ? `Nessun preferito${q ? ` per “${q}”` : ""}.`
                    : "Accedi per usare e vedere i preferiti."
                  : `Nessun risultato${q ? ` per “${q}”` : ""}.`}
              </p>
              <a
                href="https://storyset.com/people"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-xs text-zinc-400 underline hover:text-zinc-600"
              >
                People illustrations by Storyset
              </a>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
