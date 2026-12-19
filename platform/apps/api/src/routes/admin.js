import express from "express";
import { z } from "zod";
import { prisma } from "../db.js";
import { asyncRoute } from "../middleware/async.js";
import { auth, permit } from "../middleware/auth.js";

const roles = ["customer", "farmer", "admin", "manager", "staff", "warehouse", "operator", "qc", "dispatch", "finance", "farm-staff", "sales"];
const orderStatuses = ["PLACED", "STOCK_CONFIRMED", "PRODUCTION_NOTIFIED", "DISPATCH_ASSIGNED", "IN_TRANSIT", "DELIVERED", "CANCELLED"];
const allowedTransitions = {
  PLACED: ["STOCK_CONFIRMED", "DISPATCH_ASSIGNED", "CANCELLED"],
  STOCK_CONFIRMED: ["PRODUCTION_NOTIFIED", "DISPATCH_ASSIGNED", "CANCELLED"],
  PRODUCTION_NOTIFIED: ["DISPATCH_ASSIGNED", "CANCELLED"],
  DISPATCH_ASSIGNED: ["IN_TRANSIT", "CANCELLED"],
  IN_TRANSIT: ["DELIVERED", "CANCELLED"],
  DELIVERED: [],
  CANCELLED: []
};
const productSchema = z.object({
  name: z.string().trim().min(2).max(160),
  description: z.string().trim().max(2000).default(""),
  category: z.string().trim().min(2).max(80),
  sku: z.string().trim().min(2).max(80).regex(/^[a-z\d_-]+$/i),
  price: z.number().finite().positive().max(1_000_000_000),
  stock: z.number().int().min(0).max(1_000_000),
  imageUrl: z.string().trim().max(500).nullable().optional().refine(
    (value) => value == null || value === "" || (/^\/(?!\/)[a-z\d/_-]+\.(?:avif|jpe?g|png|webp)$/i.test(value) && !value.includes("..")),
    "Use an image file from the website's public folder."
  ),
  active: z.boolean().default(true)
});
const updateProductSchema = productSchema.partial().refine((value) => Object.keys(value).length > 0, "Provide at least one field to update.");
const rawMaterialSchema = z.object({
  name: z.string().trim().min(2).max(120),
  quantityKg: z.number().finite().min(0).max(100_000_000),
  reorderLevelKg: z.number().finite().min(0).max(100_000_000)
});
const updateRawMaterialSchema = rawMaterialSchema.partial().refine((value) => Object.keys(value).length > 0, "Provide at least one field to update.");
const updateUserSchema = z.object({
  role: z.enum(roles).optional(),
  isActive: z.boolean().optional()
}).refine((value) => Object.keys(value).length > 0, "Provide a role or active status.");

function roleToDatabase(role) {
  return role.toUpperCase().replaceAll("-", "_");
}

function serializeProduct(product) {
  return { ...product, price: Number(product.price) };
}

function sendNotFound(res, noun) {
  return res.status(404).json({ error: `${noun} not found.` });
}

export function createAdminRouter(prismaClient = prisma) {
  const router = express.Router();
  router.use(auth(true, prismaClient), permit("admin"));

  router.get("/overview", asyncRoute(async (_req, res) => {
    const [products, activeProducts, orders, placedOrders, customers, lowStockProducts, inventoryItems] = await Promise.all([
      prismaClient.product.count(),
      prismaClient.product.count({ where: { active: true } }),
      prismaClient.order.count(),
      prismaClient.order.count({ where: { status: "PLACED" } }),
      prismaClient.user.count({ where: { role: { in: ["CUSTOMER", "FARMER"] } } }),
      prismaClient.product.count({ where: { active: true, stock: { lte: 5 } } }),
      prismaClient.rawMaterial.count()
    ]);
    return res.json({ products, activeProducts, orders, placedOrders, customers, lowStockProducts, inventoryItems });
  }));

  router.get("/products", asyncRoute(async (_req, res) => {
    const products = await prismaClient.product.findMany({ orderBy: [{ active: "desc" }, { name: "asc" }] });
    return res.json(products.map(serializeProduct));
  }));

  router.post("/products", asyncRoute(async (req, res) => {
    const parsed = productSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
    const product = await prismaClient.product.create({ data: parsed.data });
    return res.status(201).json(serializeProduct(product));
  }));

  router.patch("/products/:id", asyncRoute(async (req, res) => {
    const parsed = updateProductSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
    const product = await prismaClient.product.updateMany({ where: { id: req.params.id }, data: parsed.data });
    if (!product.count) return sendNotFound(res, "Product");
    const updated = await prismaClient.product.findUnique({ where: { id: req.params.id } });
    return res.json(serializeProduct(updated));
  }));

  router.delete("/products/:id", asyncRoute(async (req, res) => {
    try {
      await prismaClient.product.delete({ where: { id: req.params.id } });
      return res.status(204).end();
    } catch (error) {
      if (error?.code === "P2025") return sendNotFound(res, "Product");
      if (error?.code === "P2003") {
        return res.status(409).json({ error: "This product is attached to an order. Archive it instead." });
      }
      throw error;
    }
  }));

  router.get("/orders", asyncRoute(async (_req, res) => {
    const orders = await prismaClient.order.findMany({
      include: {
        user: { select: { id: true, fullName: true, email: true, phone: true } },
        items: { include: { product: { select: { id: true, name: true, sku: true } } } },
        invoice: true,
        deliveries: true
      },
      orderBy: { createdAt: "desc" },
      take: 200
    });
    return res.json(orders);
  }));

  router.patch("/orders/:id/status", asyncRoute(async (req, res) => {
    const parsed = z.object({ status: z.enum(orderStatuses) }).safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });

    const order = await prismaClient.$transaction(async (tx) => {
      const current = await tx.order.findUnique({ where: { id: req.params.id }, include: { items: true } });
      if (!current) return null;
      if (current.status !== parsed.data.status && !allowedTransitions[current.status]?.includes(parsed.data.status)) {
        const error = new Error(`Order cannot move from ${current.status.toLowerCase().replaceAll("_", " ")} to ${parsed.data.status.toLowerCase().replaceAll("_", " ")}.`);
        error.statusCode = 409;
        throw error;
      }

      if (parsed.data.status === "CANCELLED" && current.status !== "CANCELLED") {
        for (const item of current.items) {
          await tx.product.update({ where: { id: item.productId }, data: { stock: { increment: item.quantity } } });
        }
      }

      return tx.order.update({
        where: { id: current.id },
        data: { status: parsed.data.status },
        include: {
          user: { select: { id: true, fullName: true, email: true, phone: true } },
          items: { include: { product: { select: { id: true, name: true, sku: true } } } },
          invoice: true
        }
      });
    }, { isolationLevel: "Serializable" });
    if (!order) return sendNotFound(res, "Order");
    return res.json(order);
  }));

  router.get("/inventory", asyncRoute(async (_req, res) => {
    const materials = await prismaClient.rawMaterial.findMany({ orderBy: { name: "asc" } });
    return res.json(materials.map((item) => ({
      ...item,
      quantityKg: Number(item.quantityKg),
      reorderLevelKg: Number(item.reorderLevelKg)
    })));
  }));

  router.post("/inventory", asyncRoute(async (req, res) => {
    const parsed = rawMaterialSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
    const material = await prismaClient.rawMaterial.upsert({
      where: { name: parsed.data.name },
      create: parsed.data,
      update: { quantityKg: parsed.data.quantityKg, reorderLevelKg: parsed.data.reorderLevelKg }
    });
    return res.status(201).json({
      ...material,
      quantityKg: Number(material.quantityKg),
      reorderLevelKg: Number(material.reorderLevelKg)
    });
  }));

  router.patch("/inventory/:name", asyncRoute(async (req, res) => {
    const parsed = updateRawMaterialSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
    try {
      const material = await prismaClient.rawMaterial.update({ where: { name: req.params.name }, data: parsed.data });
      return res.json({
        ...material,
        quantityKg: Number(material.quantityKg),
        reorderLevelKg: Number(material.reorderLevelKg)
      });
    } catch (error) {
      if (error?.code === "P2025") return sendNotFound(res, "Inventory item");
      throw error;
    }
  }));

  router.delete("/inventory/:name", asyncRoute(async (req, res) => {
    try {
      await prismaClient.rawMaterial.delete({ where: { name: req.params.name } });
      return res.status(204).end();
    } catch (error) {
      if (error?.code === "P2025") return sendNotFound(res, "Inventory item");
      throw error;
    }
  }));

  router.get("/users", asyncRoute(async (_req, res) => {
    const users = await prismaClient.user.findMany({
      select: { id: true, fullName: true, email: true, phone: true, role: true, isActive: true, createdAt: true },
      orderBy: { createdAt: "desc" },
      take: 500
    });
    return res.json(users.map((user) => ({ ...user, role: user.role.toLowerCase().replaceAll("_", "-") })));
  }));

  router.patch("/users/:id", asyncRoute(async (req, res) => {
    const parsed = updateUserSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
    if (req.params.id === req.user.id && (parsed.data.isActive === false || (parsed.data.role && parsed.data.role !== "admin"))) {
      return res.status(400).json({ error: "You cannot disable or demote your own admin account." });
    }

    const current = await prismaClient.user.findUnique({ where: { id: req.params.id } });
    if (!current) return sendNotFound(res, "User");
    const removesAdmin = current.role === "ADMIN" && (parsed.data.isActive === false || (parsed.data.role && parsed.data.role !== "admin"));
    if (removesAdmin) {
      const activeAdmins = await prismaClient.user.count({ where: { role: "ADMIN", isActive: true } });
      if (activeAdmins <= 1) return res.status(409).json({ error: "At least one active administrator is required." });
    }

    const data = { ...parsed.data };
    if (data.role) data.role = roleToDatabase(data.role);
    const user = await prismaClient.user.update({
      where: { id: req.params.id },
      data,
      select: { id: true, fullName: true, email: true, phone: true, role: true, isActive: true, createdAt: true }
    });
    return res.json({ ...user, role: user.role.toLowerCase().replaceAll("_", "-") });
  }));

  return router;
}

export default createAdminRouter();
