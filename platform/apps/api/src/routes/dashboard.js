import express from "express";
import { auth, permit } from "../middleware/auth.js";

const router = express.Router();

router.get("/ceo", auth(), permit("admin", "manager"), (_req, res) => {
  res.json({
    financials: {
      revenue: 18250000,
      expenses: 10920000,
      profitMarginPercent: 40.16
    },
    operations: {
      feedProducedTodayKg: 6200,
      feedSoldTodayKg: 4700,
      avgAnimalGrowthRatePercent: 5.8
    },
    inventory: {
      lowRawMaterials: ["Soybean"],
      warehouseStockAlerts: 2
    },
    logistics: {
      inTransitDeliveries: 4,
      completedToday: 12
    }
  });
});

export default router;
