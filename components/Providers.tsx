
"use client";
import { CartProvider } from "@/components/CartStore";
export default function Providers({ children }: { children: React.ReactNode }) {
  return <CartProvider>{children}</CartProvider>;
}