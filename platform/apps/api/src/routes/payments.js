import express from "express";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.get("/providers", (_req, res) => {
  res.json([
    {
      name: "Paystack",
      channels: ["cards", "bank-transfer", "ussd", "mobile-money"]
    },
    {
      name: "Flutterwave",
      channels: ["cards", "bank-transfer", "ussd", "mobile-money"]
    }
  ]);
});

router.post("/initialize", auth(), (req, res) => {
  res.status(201).json({
    provider: req.body.provider || "Paystack",
    status: "pending",
    reference: `pay-${Date.now()}`,
    amount: req.body.amount || 0
  });
});

export default router;
