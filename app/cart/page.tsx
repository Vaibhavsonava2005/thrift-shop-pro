
"use client";
import { useEffect, useMemo, useState } from "react";
import { useCart } from "@/components/CartStore";
import { formatInr } from "@/lib/format";

const hasStripe = !!process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY;

export default function CartPage() {
  const { items, setQty, remove, clear } = useCart();
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => { fetch("/api/products").then(r => r.json()).then(setProducts); }, []);

  const rows = useMemo(() => items.map(i => ({
    ...products.find(p => p.id === i.id),
    qty: i.qty
  })).filter(Boolean), [items, products]);

  const total = rows.reduce((sum, r: any) => sum + r.priceCents * r.qty, 0);

  async function checkout() {
    const res = await fetch("/api/checkout", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: items.map(i => ({ id: i.id, qty: i.qty })) })
    });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
    else alert(data.message || "Enable Stripe keys in .env first");
  }

  if (rows.length === 0) return <p>Your cart is empty.</p>;

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_320px]">
      <div className="card p-4">
        {rows.map((r: any) => (
          <div key={r.id} className="flex items-center gap-4 border-b border-white/10 py-3 last:border-b-0">
            <img src={r.imageUrl} className="h-16 w-16 rounded-lg object-cover" />
            <div className="flex-1">
              <div className="font-medium">{r.name}</div>
              <div className="text-sm opacity-70">{formatInr(r.priceCents)}</div>
            </div>
            <input type="number" min={1} value={r.qty} onChange={(e) => setQty(r.id, Number(e.target.value))} className="input w-20" />
            <button className="btn btn-ghost" onClick={() => remove(r.id)}>Remove</button>
          </div>
        ))}
      </div>
      <div className="card p-4">
        <div className="mb-2 text-lg font-semibold">Summary</div>
        <div className="mb-4">Total: <span className="font-bold">{formatInr(total)}</span></div>
        <button className="btn btn-primary w-full" onClick={checkout}>
          {process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY ? "Checkout" : "Enable payments in .env"}
        </button>
        <button className="btn btn-ghost mt-2 w-full" onClick={clear}>Clear cart</button>
      </div>
    </div>
  );
}