import { notFound } from "next/navigation";
import { getProducts } from "@/lib/getProducts";
import ProductDetail from "@/components/products/ProductDetail";

export default async function ProductPage({ params }: { params: { id: string } }) {
  const products = await getProducts();
  const product = products?.find((p) => String(p.id) === params.id);
  if (!product) return notFound();

  return <ProductDetail product={product} />;
}
