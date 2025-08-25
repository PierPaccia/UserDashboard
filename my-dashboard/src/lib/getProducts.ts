import type { Product } from "@/types/product";

type FakeItem = {
  id: number;
  title: string;
  price: number;
  image: string;
  description: string;
  category?: string;
};

const API = "https://fakestoreapi.com/products";

function mapFakeToProduct(p: FakeItem): Product {
  return {
    id: String(p.id),
    name: p.title,
    price: Number(p.price ?? 0),
    image: p.image,
    description: p.description,
    category: p.category ?? undefined,
  };
}

export type GetProductsParams = {
  category?: string;
  signal?: AbortSignal;
};

export async function getProducts({
  category,
  signal,
}: GetProductsParams = {}): Promise<Product[]> {
  const res = await fetch(API, { cache: "no-store", signal });
  if (!res.ok) {
    throw new Error(`Errore nel fetch prodotti (${res.status})`);
  }

  const data: FakeItem[] = await res.json();

  const filtered = category
    ? data.filter((p) => p.category === category)
    : data;

  return filtered.map(mapFakeToProduct);
}

export async function getProductById(
  id: string,
  opts?: { signal?: AbortSignal }
): Promise<Product | null> {
  const res = await fetch(`${API}/${encodeURIComponent(id)}`, {
    cache: "no-store",
    signal: opts?.signal,
  });
  if (!res.ok) return null;

  const p: FakeItem = await res.json();
  return mapFakeToProduct(p);
}

export async function getCategories(): Promise<string[]> {
  const res = await fetch(`${API}/categories`, { cache: "force-cache" });
  if (!res.ok) return [];
  return res.json();
}

export async function getProductsByTitle(
  q: string,
  opts?: { category?: string; signal?: AbortSignal }
) {
  const all = await getProducts({
    category: opts?.category,
    signal: opts?.signal,
  });
  const needle = q.trim().toLowerCase();
  if (!needle) return all;
  return all.filter(
    (p) =>
      p.name.toLowerCase().includes(needle) ||
      (p.description?.toLowerCase().includes(needle) ?? false)
  );
}
