"use client";
import { useMemo } from "react";
import { useStore } from "@/state/useStore";

export default function FavoriteButton({
  productId,
  className = "",
}: { productId: string; className?: string }) {
  const user = useStore((s) => s.user);
  const toggleFavorite = useStore((s) => s.toggleFavorite);

  const isFav = useMemo(
    () => !!user?.favorites?.includes(productId),
    [user?.favorites, productId]
  );

  return (
    <button
      aria-label={isFav ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"}
      onClick={() => toggleFavorite(productId)}
      className={`rounded-md p-2 border border-zinc-200 bg-white/90 hover:bg-zinc-50 ${className}`}
      title={user ? (isFav ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti") : "Accedi per usare i preferiti"}
      disabled={!user}
    >
      {isFav ? (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
          fill="currentColor" className="size-5 text-rose-600">
          <path d="M12 21s-7.5-4.5-9.75-9.75A5.25 5.25 0 0 1 12 5.25a5.25 5.25 0 0 1 9.75 6C19.5 16.5 12 21 12 21z" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none"
          viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"
          className="size-5">
          <path strokeLinecap="round" strokeLinejoin="round"
            d="M21 8.25c0-2.485-2.1-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"/>
        </svg>
      )}
    </button>
  );
}
