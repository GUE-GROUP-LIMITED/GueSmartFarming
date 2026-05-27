import express from "express";
import { auth, permit } from "../middleware/auth.js";

const router = express.Router();

router.get("/poultry", auth(), permit("admin", "manager", "farm-staff"), (_req, res) => {
  res.json({
    birdCount: 18200,
    mortalityRatePercent: 1.7,
    dailyFeedConsumptionKg: 3100,
    eggProductionDaily: 5400,
    nextVaccination: "2026-06-03"
  });
});

router.get("/fish", auth(), permit("admin", "manager", "farm-staff"), (_req, res) => {
  res.json({
    pondsActive: 8,
    stockingCount: 26400,
    feedRateKgPerDay: 730,
    waterChangeCycleDays: 5,
    avgGrowthGPerFish: 3.9
  });
});

router.get("/pig", auth(), permit("admin", "manager", "farm-staff"), (_req, res) => {
  res.json({
    population: 670,
    avgWeightGainKgPerWeek: 2.2,
    medicationCompliancePercent: 98,
    feedConversionRatio: 2.7
  });
});

export default router;
