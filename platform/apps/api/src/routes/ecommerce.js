import express from "express";
import { z } from "zod";
import { prisma } from "../db.js";
import { asyncRoute } from "../middleware/async.js";
import { auth } from "../middleware/auth.js";

const createOrderSchema = z.object({
  items: z.array(z.object({
    productId: z.string().min(1),
    quantity: z.number().int().positive().max(1000)
  })).min(1).max(50),
  deliveryAddress: z.string().trim().min(5).max(1000),
  recurring: z.boolean().optional().default(false)
});

function serializeProduct(product) {
  return { ...product, price: Number(product.price) };
}

export function createEcommerceRouter(prismaClient = prisma) {
  const router = express.Router();

  router.get("/products", asyncRoute(async (_req, res) => {
    const products = await prismaClient.product.findMany({
      where: { active: true },
      orderBy: { name: "asc" }
    });
    return res.json(products.map(serializeProduct));
  }));

  router.get("/orders", auth(true, prismaClient), asyncRoute(async (req, res) => {
    const where = req.user.role === "admin" ? {} : { userId: req.user.id };
    const orders = await prismaClient.order.findMany({
      where,
      include: {
        items: { include: { product: true } },
        invoice: true,
        deliveries: true
      },
      orderBy: { createdAt: "desc" }
    });
    return res.json(orders);
  }));

  router.post("/orders", auth(true, prismaClient), asyncRoute(async (req, res) => {
    const parsed = createOrderSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });

    const quantities = new Map();
    for (const item of parsed.data.items) {
      quantities.set(item.productId, (quantities.get(item.productId) || 0) + item.quantity);
    }
    const items = [...quantities].map(([productId, quantity]) => ({ productId, quantity }));

    const order = await prismaClient.$transaction(async (tx) => {
      const products = await tx.product.findMany({
        where: { id: { in: items.map((item) => item.productId) }, active: true }
      });
      if (products.length !== items.length) {
        const error = new Error("One or more products are unavailable.");
        error.statusCode = 400;
        throw error;
      }

      const productById = new Map(products.map((product) => [product.id, product]));
      let totalCents = 0;
      const orderItems = items.map((item) => {
        const product = productById.get(item.productId);
        if (product.stock < item.quantity) {
          const error = new Error(`${product.name} does not have enough stock.`);
          error.statusCode = 409;
          throw error;
        }
        totalCents += Math.round(Number(product.price) * 100) * item.quantity;
        return { ...item, unitPrice: product.price };
      });

      for (const item of items) {
        const result = await tx.product.updateMany({
          where: { id: item.productId, active: true, stock: { gte: item.quantity } },
          data: { stock: { decrement: item.quantity } }
        });
        if (result.count !== 1) {
          const error = new Error("Stock changed while the order was being placed. Please review your cart.");
          error.statusCode = 409;
          throw error;
        }
      }

      return tx.order.create({
        data: {
          userId: req.user.id,
          deliveryAddress: parsed.data.deliveryAddress,
          recurring: parsed.data.recurring,
          items: { create: orderItems },
          invoice: { create: { amount: totalCents / 100, status: "unpaid" } }
        },
        include: {
          items: { include: { product: true } },
          invoice: true
        }
      });
    });

    return res.status(201).json(order);
  }));

  return router;
}

export default createEcommerceRouter();
