"use client";
import { useMemo, useState } from "react";
import type { Product } from "@/types/product";
import ProductCard from "./ProductCard";

export default function ProductList({ products }: { products: Product[] }) {
  const [q, setQ] = useState("");

  // filtro "safe" per evitare il crash su toLowerCase
  const filtered = useMemo(() => {
    const list = Array.isArray(products) ? products : [];
    const query = (q ?? "").toLowerCase();
    return list.filter((p) => (p?.name ?? "").toLowerCase().includes(query));
  }, [products, q]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-xl font-semibold">Prodotti</h1>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cerca prodotti…"
          className="w-full max-w-xs rounded-md border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          aria-label="Cerca prodotti"
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-4 text-sm text-zinc-600">Nessun risultato per “{q}”.</p>
      )}
    </div>
  );
}
