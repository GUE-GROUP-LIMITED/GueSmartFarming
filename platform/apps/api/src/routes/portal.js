import express from "express";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.get("/profile", auth(), (req, res) => {
  res.json({
    id: req.user.id,
    role: req.user.role,
    accountType: req.user.role === "farmer" ? "Farmer" : "Staff",
    features: ["Order history", "Invoices", "Delivery tracking", "Quick reorder"]
  });
});

router.get("/invoices", auth(), (req, res) => {
  res.json([
    { id: "inv-001", farmerId: req.user.id, amount: 92000, status: "paid" },
    { id: "inv-002", farmerId: req.user.id, amount: 42000, status: "unpaid" }
  ]);
});

export default router;
