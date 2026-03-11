
"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

type Item = { id: number; qty: number };
type CartContextType = {
  items: Item[];
  add: (id: number) => void;
  remove: (id: number) => void;
  setQty: (id: number, qty: number) => void;
  clear: () => void;
};
const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  useEffect(() => { const raw = localStorage.getItem("cart"); if (raw) setItems(JSON.parse(raw)); }, []);
  useEffect(() => { localStorage.setItem("cart", JSON.stringify(items)); }, [items]);
  const api = useMemo<CartContextType>(() => ({
    items,
    add: (id) => setItems(prev => {
      const f = prev.find(p => p.id === id);
      return f ? prev.map(p => p.id === id ? { ...p, qty: p.qty + 1 } : p) : [...prev, { id, qty: 1 }];
    }),
    remove: (id) => setItems(prev => prev.filter(p => p.id !== id)),
    setQty: (id, qty) => setItems(prev => prev.map(p => p.id === id ? { ...p, qty } : p)),
    clear: () => setItems([]),
  }), [items]);
  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}