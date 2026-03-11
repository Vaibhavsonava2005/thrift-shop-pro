
"use client";
import { useEffect, useState } from "react";

export default function AdminPage() {
  const [key, setKey] = useState("");
  const [products, setProducts] = useState<any[]>([]);
  const [err, setErr] = useState<string>("");
  const [form, setForm] = useState({ name: "", description: "", priceCents: 0, imageUrl: "" });

  async function load() {
    setErr("");
    try {
      const r = await fetch("/api/products");
      if (!r.ok) throw new Error(await r.text());
      setProducts(await r.json());
    } catch (e: any) {
      setErr("Database not ready. Run: npx prisma migrate dev && npm run db:seed");
      setProducts([]);
    }
  }
  useEffect(() => { load(); }, []);

  async function create() {
    const r = await fetch("/api/products", { method: "POST", headers: { "Content-Type": "application/json", "x-admin-key": key }, body: JSON.stringify(form) });
    if (!r.ok) { alert("Database not ready or unauthorized."); return; }
    setForm({ name: "", description: "", priceCents: 0, imageUrl: "" });
    load();
  }

  async function remove(id: number) {
    const r = await fetch(`/api/products/${id}`, { method: "DELETE", headers: { "x-admin-key": key } });
    if (!r.ok) { alert("Database not ready or unauthorized."); return; }
    load();
  }

  return (
    <div className="grid gap-6 md:grid-cols-[420px_1fr]">
      <div className="card p-4">
        <h2 className="mb-3 text-lg font-semibold">Admin Key</h2>
        <input className="input" placeholder="Enter ADMIN_PASSWORD" value={key} onChange={(e) => setKey(e.target.value)} />
        <h2 className="mb-2 mt-6 text-lg font-semibold">Add Product</h2>
        <input className="input" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <textarea className="input mt-2" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <input type="number" className="input mt-2" placeholder="Price in cents (e.g. 1999)" value={form.priceCents} onChange={(e) => setForm({ ...form, priceCents: Number(e.target.value) })} />
        <input className="input mt-2" placeholder="Image URL" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} />
        <button className="btn btn-primary mt-3 w-full" onClick={create}>Create</button>
        {err && <p className="mt-3 text-sm text-red-300">{err}</p>}
      </div>
      <div className="card p-4">
        <h2 className="mb-3 text-lg font-semibold">Products</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <div key={p.id} className="card overflow-hidden">
              <img src={p.imageUrl} className="h-40 w-full object-cover" />
              <div className="p-3">
                <div className="font-medium">{p.name}</div>
                <div className="text-xs opacity-70">{p.description}</div>
                <button className="btn btn-ghost mt-2" onClick={() => remove(p.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}