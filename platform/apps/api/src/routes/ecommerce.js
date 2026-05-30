import express from "express";
import { z } from "zod";
import { auth } from "../middleware/auth.js";

const router = express.Router();

const products = [
  { id: "p1", name: "Poultry Feed", category: "feed", price: 42000 },
  { id: "p2", name: "Fish Feed", category: "feed", price: 50000 },
  { id: "p3", name: "Pig Feed", category: "feed", price: 36000 },
  { id: "p4", name: "Cattle Feed", category: "feed", price: 47000 },
  { id: "p5", name: "Organic Manure", category: "fertilizer", price: 8000 },
  { id: "p6", name: "Compost Fertilizer", category: "fertilizer", price: 9500 },
  { id: "p7", name: "Bio Fertilizer", category: "fertilizer", price: 12000 }
];

const orders = [];

const createOrderSchema = z.object({
  items: z.array(
    z.object({
      productId: z.string(),
      quantity: z.number().int().positive()
    })
  ).min(1),
  deliveryAddress: z.string().min(5),
  recurring: z.boolean().optional().default(false)
});

router.get("/products", (_req, res) => {
  res.json(products);
});

router.get("/orders", auth(), (req, res) => {
  const scoped = req.user.role === "admin" ? orders : orders.filter((o) => o.farmerId === req.user.id);
  res.json(scoped);
});

router.post("/orders", auth(), (req, res) => {
  const parsed = createOrderSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const order = {
    id: `ord-${Date.now()}`,
    farmerId: req.user.id,
    status: "placed",
    createdAt: new Date().toISOString(),
    workflow: [
      "Farmer placed order",
      "Warehouse confirms stock",
      "Production notified if stock low",
      "Dispatch assigned",
      "Delivery tracking activated"
    ],
    ...parsed.data
  };

  orders.push(order);
  return res.status(201).json(order);
});

export default router;
