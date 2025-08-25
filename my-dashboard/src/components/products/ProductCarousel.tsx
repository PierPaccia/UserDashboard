"use client";

import { useRef } from "react";
import type { Product } from "@/types/product";
import ProductCard from "./ProductCard";

type Props = {
  title: string;
  products: Product[];
  badge?: string;
};

export default function ProductCarousel({ title, products, badge }: Props) {
  const scroller = useRef<HTMLDivElement>(null);

  const scrollBy = (delta: number) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div className="mb-3 flex items-center justify-between ">
        <h2 className="text-xl font-semibold">{title}</h2>
        <div className="hidden md:flex gap-2">
          <button
            aria-label="Scorri indietro"
            onClick={() => scrollBy(-400)}
            className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm hover:bg-blue-50"
          >
            ←
          </button>
          <button
            aria-label="Scorri avanti"
            onClick={() => scrollBy(400)}
            className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm hover:bg-purple-100"
          >
            →
          </button>
        </div>
      </div>

      <div
        ref={scroller}
        className="relative flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2
                   [-ms-overflow-style:none] [scrollbar-width:none]
                   [&::-webkit-scrollbar]:hidden"
      >
        {products.map((p) => (
          <div key={p.id} className="snap-start shrink-0 w-64">
            <div className="relative">
              {badge && (
                <span className="absolute left-2 top-2 z-10 rounded-md bg-blue-400 px-2 py-1 text-xs font-semibold text-black">
                  {badge}
                </span>
              )}
              <ProductCard product={p} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
