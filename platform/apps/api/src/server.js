import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { prisma } from "./db.js";
import { asyncRoute } from "./middleware/async.js";
import { createAuthRouter } from "./routes/auth.js";
import { createEcommerceRouter } from "./routes/ecommerce.js";
import { createAdminRouter } from "./routes/admin.js";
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

export function createApp({ prismaClient = prisma } = {}) {
  const app = express();
  const allowedOrigins = (process.env.WEB_ORIGIN || "http://localhost:3000")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.disable("x-powered-by");
  app.use(cors({ origin: allowedOrigins, credentials: true }));
  app.use(express.json({ limit: "1mb" }));
  if (process.env.NODE_ENV !== "test") app.use(morgan("dev"));

  app.get("/health", (_req, res) => {
    res.json({ name: "Gue Smart Farming Platform API", status: "ok", version: "1.0.0" });
  });
  app.get("/health/ready", asyncRoute(async (_req, res) => {
    await prismaClient.$connect();
    return res.json({ status: "ready", database: "connected" });
  }));

  app.use("/api/auth", createAuthRouter(prismaClient));
  app.use("/api/ecommerce", createEcommerceRouter(prismaClient));
  app.use("/api/admin", createAdminRouter(prismaClient));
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

  app.use((req, res) => res.status(404).json({ error: "Route not found." }));
  app.use((error, _req, res, _next) => {
    const statusCode = error?.statusCode || (error?.code === "P2002" ? 409 : 500);
    if (statusCode >= 500) console.error(error);
    return res.status(statusCode).json({
      error: statusCode >= 500 ? "An unexpected server error occurred." : error.message
    });
  });

  return app;
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const app = createApp();
  const port = Number(process.env.API_PORT) || 4000;
  const server = app.listen(port, () => console.log(`API running on http://localhost:${port}`));
  const shutdown = async () => {
    server.close(async () => {
      await prisma.$disconnect();
      process.exit(0);
    });
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}
