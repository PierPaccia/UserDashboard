import { getProducts } from "@/lib/getProducts";
import ProductList from "@/components/products/ProductList";

export default async function FavoritesPage() {
  const products = await getProducts();
  return <ProductList products={products ?? []} mode="favorites" />;
}
