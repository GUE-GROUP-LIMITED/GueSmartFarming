import express from "express";
import { prisma } from "../db.js";
import { asyncRoute } from "../middleware/async.js";
import { auth, permit } from "../middleware/auth.js";

const router = express.Router();

router.get("/raw-materials", auth(), permit("admin", "manager", "warehouse"), asyncRoute(async (_req, res) => {
  const materials = await prisma.rawMaterial.findMany({ orderBy: { name: "asc" } });
  return res.json(materials.map((item) => ({
    ...item,
    quantityKg: Number(item.quantityKg),
    reorderLevelKg: Number(item.reorderLevelKg),
    lowStock: Number(item.quantityKg) <= Number(item.reorderLevelKg)
  })));
}));

export default router;
