
import { db } from "@/lib/db";
import ClientCard from "@/components/ClientCard";

const FALLBACK = [
  { id: 1001, name: "Vintage Denim Jacket", description: "Classic blue denim, slightly oversized.", priceCents: 2499, imageUrl: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1600&auto=format&fit=crop" },
  { id: 1002, name: "Retro Graphic Tee", description: "90s band tee, soft cotton.", priceCents: 1299, imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop" },
  { id: 1003, name: "Corduroy Pants", description: "Brown cords, tapered fit.", priceCents: 1999, imageUrl: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=1600&auto=format&fit=crop" },
];

async function Products() {
  let products: any[] = [];
  try {
    products = await db.product.findMany({ where: { published: true }, orderBy: { createdAt: "desc" } });
    if (!products || products.length === 0) products = FALLBACK;
  } catch {
    products = FALLBACK;
  }
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => <ClientCard key={p.id} product={p} />)}
    </div>
  );
}

export default function Page() {
  return (
    <>
      <section className="mb-8">
        <h1 className="mb-2 text-3xl font-black">Discover pre-loved gems</h1>
        <p className="opacity-80">Quality thrift fashion at friendly prices. New drops weekly.</p>
      </section>
      {/* @ts-expect-error Async Server Component */}
      <Products />
    </>
  );
}