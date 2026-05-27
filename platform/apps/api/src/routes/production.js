import express from "express";
import { auth, permit } from "../middleware/auth.js";

const router = express.Router();

const batches = [
  {
    id: "batch-2026-0007",
    productionDate: "2026-05-27",
    formula: "Broiler Starter v1.2",
    operator: "Shift A",
    qcApproved: true
  }
];

router.get("/batches", auth(), permit("admin", "manager", "operator", "qc"), (_req, res) => {
  res.json(batches);
});

router.post("/batches", auth(), permit("admin", "manager", "operator"), (req, res) => {
  const batch = {
    id: `batch-${Date.now()}`,
    productionDate: new Date().toISOString().slice(0, 10),
    formula: req.body.formula || "Unspecified",
    operator: req.user.id,
    qcApproved: false
  };

  batches.push(batch);
  res.status(201).json(batch);
});

export default router;
