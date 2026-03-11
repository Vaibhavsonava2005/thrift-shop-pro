
"use client";
import ProductCard from "./ProductCard";
import { useCart } from "./CartStore";

export default function ClientCard({ product }: { product: any }) {
  const { add } = useCart();
  return <ProductCard product={product} onAdd={() => add(product.id)} />;
}