
import { db } from "@/lib/db";

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const key = req.headers.get("x-admin-key");
    if (key !== process.env.ADMIN_PASSWORD) return new Response("Unauthorized", { status: 401 });
    const id = Number(params.id);
    await db.product.delete({ where: { id } });
    return new Response(null, { status: 204 });
  } catch {
    return new Response("Database not ready", { status: 503 });
  }
}