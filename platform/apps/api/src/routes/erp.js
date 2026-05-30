import express from "express";
import { auth, permit } from "../middleware/auth.js";

const router = express.Router();

const formulas = [
  {
    id: "frm-001",
    name: "Broiler Starter",
    version: "1.2",
    targetProteinPercent: 21,
    ingredients: [
      { name: "Maize", percent: 45 },
      { name: "Soybean", percent: 30 },
      { name: "Fish meal", percent: 5 }
    ],
    costPerBag: 36500
  }
];

router.get("/formulations", auth(), permit("admin", "manager", "operator", "staff"), (_req, res) => {
  res.json(formulas);
});

router.get("/operations-summary", auth(), permit("admin", "manager"), (_req, res) => {
  res.json({
    feedProducedTodayKg: 6200,
    feedSoldTodayKg: 4700,
    activeBatches: 3,
    qcPending: 1
  });
});

export default router;
