import "dotenv/config";
import crypto from "node:crypto";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const derivedKey = crypto.pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");
  return `${salt}:${derivedKey}`;
}

const products = [
  {
    id: "starter", name: "Broiler Starter (50kg)", category: "Feed", sku: "GUE-STARTER-50",
    price: 42000, description: "High-protein starter feed for strong, healthy chick growth.", imageUrl: "/product-starter.jpg"
  },
  {
    id: "grower", name: "Broiler Grower (50kg)", category: "Feed", sku: "GUE-GROWER-50",
    price: 38000, description: "Balanced nutrition for steady weight gain and flock health.", imageUrl: "/product-grower.jpg"
  },
  {
    id: "fish", name: "Fish Feed Floating (50kg)", category: "Feed", sku: "GUE-FISH-50",
    price: 50000, description: "Floating feed formulated for catfish and tilapia farming.", imageUrl: "/product-fish.jpg"
  },
  {
    id: "pig", name: "Pig Feed (50kg)", category: "Feed", sku: "GUE-PIG-50",
    price: 36000, description: "High-protein feed supporting healthy pig growth.", imageUrl: "/product-pig.jpg"
  },
  {
    id: "fertilizer", name: "Organic Manure (50kg)", category: "Fertilizer", sku: "GUE-MANURE-50",
    price: 8000, description: "Organic manure that nourishes soil and strengthens crops.", imageUrl: "/product-manure.jpg"
  }
];

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const fullName = process.env.ADMIN_NAME?.trim() || "Gue Administrator";
  if (!email || email === "admin@example.com" || !password || password.length < 12 || password.startsWith("replace-")) {
    throw new Error("Set ADMIN_EMAIL and an ADMIN_PASSWORD of at least 12 characters before seeding.");
  }

  for (const product of products) {
    const { id, ...fields } = product;
    await prisma.product.upsert({
      where: { id },
      create: { id, ...fields, stock: 0 },
      update: fields
    });
  }

  await prisma.user.upsert({
    where: { email },
    create: {
      fullName,
      email,
      passwordHash: hashPassword(password),
      role: "ADMIN",
      isActive: true
    },
    update: {
      fullName,
      passwordHash: hashPassword(password),
      role: "ADMIN",
      isActive: true
    }
  });

  console.log(`Seeded ${products.length} products and administrator ${email}.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());
