
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

async function main() {
  const count = await db.product.count();
  if (count > 0) return;
  await db.product.createMany({
    data: [
      { name: "Vintage Denim Jacket", description: "Classic blue denim, slightly oversized.", priceCents: 2499, imageUrl: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1600&auto=format&fit=crop" },
      { name: "Retro Graphic Tee", description: "90s band tee, soft cotton.", priceCents: 1299, imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop" },
      { name: "Corduroy Pants", description: "Brown cords, tapered fit.", priceCents: 1999, imageUrl: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=1600&auto=format&fit=crop" }
    ]
  });
}

main().finally(() => db.$disconnect());