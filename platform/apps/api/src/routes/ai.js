import express from "express";
import { auth, permit } from "../middleware/auth.js";

const router = express.Router();

router.get("/feed-optimization", auth(), permit("admin", "manager", "nutritionist"), (_req, res) => {
  res.json({
    recommendation: "Increase maize by 3%, reduce soybean by 2% using current market prices.",
    estimatedCostReductionPerBag: 850,
    proteinTargetMaintained: true
  });
});

router.get("/disease-risk", auth(), permit("admin", "manager", "farm-staff"), (_req, res) => {
  res.json({
    poultryRisk: "low",
    fishRisk: "medium",
    pigRisk: "low",
    trigger: "Slight increase in pond temperature variance"
  });
});

router.get("/sales-forecast", auth(), permit("admin", "manager", "sales"), (_req, res) => {
  res.json({
    next30DaysDemandKg: {
      poultry: 118000,
      fish: 42000,
      pig: 27000,
      cattle: 15000
    },
    recommendedRawMaterialProcurementDate: "2026-06-02"
  });
});

export default router;
