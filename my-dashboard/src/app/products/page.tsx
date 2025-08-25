import ProductList from "@/components/products/ProductList";
import { getProducts, getProductsByTitle } from "@/lib/getProducts";

type Props = { searchParams: { q?: string; category?: string } };

const CATEGORY_LABELS = {
  "men's clothing": "Uomo",
  "women's clothing": "Donna",
  jewelery: "Gioielli",
  electronics: "Elettronica",
} as const;

export default async function ProductsPage({ searchParams }: Props) {
  const q = typeof searchParams.q === "string" ? searchParams.q.trim() : "";
  const categoryParam =
    typeof searchParams.category === "string"
      ? searchParams.category
      : undefined;

  const category = categoryParam
    ? decodeURIComponent(categoryParam)
    : undefined;

  const displayCategory =
    category && CATEGORY_LABELS[category as keyof typeof CATEGORY_LABELS]
      ? CATEGORY_LABELS[category as keyof typeof CATEGORY_LABELS]
      : category;

  const products = q
    ? await getProductsByTitle(q, { category })
    : await getProducts({ category });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-semibold mb-6">
        {q
          ? `Risultati per “${q}”`
          : category
          ? `Categoria: ${displayCategory}`
          : "Tutti i prodotti"}
      </h1>
      <ProductList key={category ?? "all"} products={products} />
    </div>
  );
}
