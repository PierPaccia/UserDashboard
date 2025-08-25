"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useMemo } from "react";
import type { Product } from "@/types/product";
import { useStore } from "@/state/useStore";
import Snackbar from "@/components/ui/Snackbar";

type Props = { product: Product };

export default function ProductCard({ product }: Props) {
  const [broken, setBroken] = useState(false);
  const toggleFavorite = useStore((s) => s.toggleFavorite);
  const user = useStore((s) => s.user);

  const [snackOpen, setSnackOpen] = useState(false);
  const [snackMsg, setSnackMsg] = useState("");

  const isFav = useMemo(
    () => !!user?.favorites?.includes(product.id),
    [user?.favorites, product.id]
  );

  const onFavClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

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
    <article className="group h-[350px] overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-md">
      <Link href={`/product/${product.id}`} className="block">
        <div className="relative aspect-[4/3] bg-zinc-100">
          {!broken ? (
            <Image
              src={product.image || "/placeholder.png"}
              alt={product.name || "Prodotto"}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="object-contain p-4"
              onError={() => setBroken(true)}
            />
          ) : (
            <img
              src="/placeholder.png"
              alt="Immagine non disponibile"
              className="absolute inset-0 h-full w-full object-contain p-6"
            />
          )}
        </div>

        <div className="p-4 space-y-2">
          <h3 className="text-sm font-medium text-zinc-900 group-hover:underline line-clamp-2">
            {product.name || "Senza nome"}
          </h3>

          <p className="text-sm text-zinc-600 line-clamp-2">
            {product.description || "—"}
          </p>

          <div className="mt-2 flex items-center justify-between">
            <span className="text-base font-semibold">
              € {Number(product.price).toFixed(2)}
            </span>
            <button
              type="button"
              onClick={onFavClick}
              aria-label={isFav ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"}
              className="p-2 rounded-full hover:bg-purple-100"
              title={user ? (isFav ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti") : "Accedi per i preferiti"}
            >
              {isFav ? (
                <svg className="size-6 text-rose-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21s-7.5-4.5-9.75-9.75A5.25 5.25 0 0 1 12 5.25a5.25 5.25 0 0 1 9.75 6C19.5 16.5 12 21 12 21z" />
                </svg>
              ) : (
                <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </Link>

      <Snackbar
        open={snackOpen}
        onClose={() => setSnackOpen(false)}
        message={snackMsg}
        autoHideMs={3500}
      />
    </article>
  );
}
