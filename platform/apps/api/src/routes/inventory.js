import express from "express";
import { auth, permit } from "../middleware/auth.js";

const router = express.Router();

const stock = [
  { item: "Maize", quantityKg: 9200, reorderLevelKg: 6000 },
  { item: "Soybean", quantityKg: 2800, reorderLevelKg: 4000 },
  { item: "Fish meal", quantityKg: 2100, reorderLevelKg: 2000 },
  { item: "Premix", quantityKg: 640, reorderLevelKg: 500 }
];

router.get("/raw-materials", auth(), permit("admin", "manager", "warehouse"), (_req, res) => {
  const withAlerts = stock.map((s) => ({
    ...s,
    lowStock: s.quantityKg <= s.reorderLevelKg
  }));

  res.json(withAlerts);
});

export default router;
