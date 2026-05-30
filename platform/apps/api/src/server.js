import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";

import ecommerceRouter from "./routes/ecommerce.js";
import portalRouter from "./routes/portal.js";
import erpRouter from "./routes/erp.js";
import inventoryRouter from "./routes/inventory.js";
import productionRouter from "./routes/production.js";
import livestockRouter from "./routes/livestock.js";
import logisticsRouter from "./routes/logistics.js";
import accountingRouter from "./routes/accounting.js";
import dashboardRouter from "./routes/dashboard.js";
import paymentsRouter from "./routes/payments.js";
import aiRouter from "./routes/ai.js";
import authRouter from "./routes/auth.js";

const app = express();
const port = process.env.API_PORT || 4000;

app.use(
  cors({
    origin: process.env.WEB_ORIGIN || "http://localhost:3000",
    credentials: true
  })
);
app.use(express.json());
app.use(morgan("dev"));

app.get("/health", (_req, res) => {
  res.json({
    name: "Gue Smart Farming Platform API",
    status: "ok",
    version: "1.0.0"
  });
});

app.use("/api/auth", authRouter);

app.use("/api/ecommerce", ecommerceRouter);
app.use("/api/portal", portalRouter);
app.use("/api/erp", erpRouter);
app.use("/api/inventory", inventoryRouter);
app.use("/api/production", productionRouter);
app.use("/api/livestock", livestockRouter);
app.use("/api/logistics", logisticsRouter);
app.use("/api/accounting", accountingRouter);
app.use("/api/dashboard", dashboardRouter);
app.use("/api/payments", paymentsRouter);
app.use("/api/ai", aiRouter);

app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
