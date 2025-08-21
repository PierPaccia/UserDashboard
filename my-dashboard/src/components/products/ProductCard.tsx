import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/types/product";

type Props = { product: Product };

export default function ProductCard({ product }: Props) {
  return (
    <article className="group overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-md">
      {/* immagine */}
      <div className="relative aspect-[4/3] bg-zinc-100">
        <Image
          src={product.image || "/placeholder.png"} // opzionale: metti un placeholder in /public
          alt={product.name || "Prodotto"}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
          className="object-contain p-4"
        />
      </div>

      {/* testo */}
      <div className="p-4 space-y-2">
        <h3 className="text-sm font-medium text-zinc-900 group-hover:underline">
          <Link href={`/products/${product.id}`}>{product.name || "Senza nome"}</Link>
        </h3>

        <p className="text-sm text-zinc-600 h-12 overflow-hidden">
          {product.description || "—"}
        </p>

        <div className="mt-2 flex items-center justify-between">
          <span className="text-base font-semibold">
            € {Number(product.price).toFixed(2)}
          </span>
          <Link
            href={`/products/${product.id}`}
            className="text-sm text-emerald-700 hover:underline"
          >
            Dettagli
          </Link>
        </div>
      </div>
    </article>
  );
}
