import express from "express";
import { auth, permit } from "../middleware/auth.js";

const router = express.Router();

router.get("/summary", auth(), permit("admin", "finance", "manager"), (_req, res) => {
  const revenue = 18250000;
  const expenses = 10920000;
  const profitMargin = Number((((revenue - expenses) / revenue) * 100).toFixed(2));

  res.json({
    revenue,
    expenses,
    profitMargin,
    currency: "NGN"
  });
});

export default router;
