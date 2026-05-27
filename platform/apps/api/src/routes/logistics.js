import express from "express";
import { auth, permit } from "../middleware/auth.js";

const router = express.Router();

const deliveries = [
  {
    id: "del-001",
    orderId: "ord-123",
    driver: "Driver A",
    vehicle: "Truck 3",
    status: "in-transit",
    eta: "2026-05-28T14:00:00Z"
  }
];

router.get("/deliveries", auth(), permit("admin", "manager", "dispatch", "farmer"), (_req, res) => {
  res.json(deliveries);
});

router.post("/deliveries/:id/confirm", auth(), permit("admin", "dispatch", "farmer"), (req, res) => {
  const delivery = deliveries.find((d) => d.id === req.params.id);

  if (!delivery) {
    return res.status(404).json({ error: "Delivery not found" });
  }

  delivery.status = "delivered";
  delivery.confirmedAt = new Date().toISOString();
  return res.json(delivery);
});

export default router;
