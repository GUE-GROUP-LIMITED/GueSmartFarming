import express from "express";
import { prisma } from "../db.js";
import { asyncRoute } from "../middleware/async.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.get("/profile", auth(), (req, res) => {
  res.json({
    id: req.user.id,
    role: req.user.role,
    accountType: req.user.role === "farmer" ? "Farmer" : "Customer",
    features: ["Order history", "Invoices", "Delivery tracking", "Quick reorder"]
  });
});

router.get("/orders", auth(), asyncRoute(async (req, res) => {
  const orders = await prisma.order.findMany({
    where: { userId: req.user.id },
    include: {
      items: { include: { product: { select: { name: true, sku: true } } } },
      invoice: true,
      deliveries: true
    },
    orderBy: { createdAt: "desc" },
    take: 100
  });
  return res.json(orders);
}));

router.get("/invoices", auth(), asyncRoute(async (req, res) => {
  const invoices = await prisma.invoice.findMany({
    where: { order: { userId: req.user.id } },
    include: { order: { select: { id: true, status: true, createdAt: true } } },
    orderBy: { issuedAt: "desc" },
    take: 100
  });
  return res.json(invoices.map((invoice) => ({ ...invoice, amount: Number(invoice.amount) })));
}));

export default router;
