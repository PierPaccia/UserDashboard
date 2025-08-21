import type { Product } from "@/types/product";

type FakeItem = {
  id: number;
  title: string;
  price: number;
  image: string;
  description: string;
};

const API = "https://fakestoreapi.com/products";

export async function getProducts(): Promise<Product[]> {
  const res = await fetch(API, { cache: "no-store" });
  if (!res.ok) throw new Error("Errore nel fetch prodotti");
  const data: FakeItem[] = await res.json();

  return data.map((p) => ({
    id: String(p.id),
    name: p.title,
    price: p.price,
    image: p.image,
    description: p.description,
  }));
}

export async function getProductById(id: string): Promise<Product | null> {
  const res = await fetch(`${API}/${id}`, { cache: "no-store" });
  if (!res.ok) return null;
  const p: FakeItem = await res.json();
  return {
    id: String(p.id),
    name: p.title,
    price: p.price,
    image: p.image,
    description: p.description,
  };
}
