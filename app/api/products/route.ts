
import { db } from "@/lib/db";
import { z } from "zod";

const FALLBACK = [
  { id: 1001, name: "Vintage Denim Jacket", description: "Classic blue denim, slightly oversized.", priceCents: 2499, imageUrl: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1600&auto=format&fit=crop", published: true },
  { id: 1002, name: "Retro Graphic Tee", description: "90s band tee, soft cotton.", priceCents: 1299, imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop", published: true },
  { id: 1003, name: "Corduroy Pants", description: "Brown cords, tapered fit.", priceCents: 1999, imageUrl: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=1600&auto=format&fit=crop", published: true },
];

export async function GET() {
  try {
    const items = await db.product.findMany({ where: { published: true } });
    return Response.json(items.length ? items : FALLBACK);
  } catch {
    return Response.json(FALLBACK);
  }
}

const Body = z.object({ name: z.string().min(1), description: z.string().min(1), priceCents: z.number().int().positive(), imageUrl: z.string().url() });

export async function POST(req: Request) {
  try {
    const key = req.headers.get("x-admin-key");
    if (key !== process.env.ADMIN_PASSWORD) return new Response("Unauthorized", { status: 401 });
    const json = await req.json();
    const parsed = Body.safeParse(json);
    if (!parsed.success) return new Response("Bad Request", { status: 400 });
    const p = await db.product.create({ data: parsed.data });
    return Response.json(p);
  } catch {
    return new Response("Database not ready", { status: 503 });
  }
}