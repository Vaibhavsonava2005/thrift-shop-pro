
import Stripe from "stripe";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  const hasKeys = !!process.env.STRIPE_SECRET_KEY;
  if (!hasKeys) {
    return Response.json({ message: "Stripe not configured. Add keys in .env." }, { status: 200 });
  }
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2024-06-20" as any });
  const { items } = await req.json();
  if (!Array.isArray(items)) return new Response("Bad Request", { status: 400 });

  const ids = items.map((i: any) => i.id);
  const products = await db.product.findMany({ where: { id: { in: ids } } });
  const line_items = items.map((i: any) => {
    const p = products.find((x) => x.id === i.id);
    if (!p) throw new Error("Product missing");
    return { quantity: i.qty, price_data: { currency: "inr", product_data: { name: p.name }, unit_amount: p.priceCents } } as any;
  });

  const base = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
  const session = await stripe.checkout.sessions.create({
    line_items, mode: "payment", success_url: `${base}/success`, cancel_url: `${base}/cancel`
  });
  return Response.json({ url: session.url });
}