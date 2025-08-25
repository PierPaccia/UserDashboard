import Hero from "@/components/home/Hero";
import CategoryGrid from "@/components/home/CategoryGrid";
import ProductCarousel from "@/components/products/ProductCarousel";
import { getProducts } from "@/lib/getProducts";
import type { Product } from "@/types/product";

function pickRandom<T>(arr: T[], n: number) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}

export default async function HomePage() {
  const products = (await getProducts()) ?? [];

  const top = pickRandom(products, 8);
  const onSale = pickRandom(products, 8);

  return (
    <main>
      <Hero />

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-xl font-semibold mb-4">Categorie</h2>
        <CategoryGrid />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <ProductCarousel title="Top della settimana" products={top as Product[]} />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <ProductCarousel
          title="In saldo"
          products={onSale as Product[]}
          badge="-30%"
        />
      </section>
    </main>
  );
}
