import express from "express";
import crypto from "node:crypto";
import { z } from "zod";
import { prisma } from "../db.js";
import { auth } from "../middleware/auth.js";
import { clearAuthCookie, setAuthCookie } from "../middleware/cookie.js";

const router = express.Router();
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7;

const accountSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(["customer", "farmer"]).default("customer")
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const derivedKey = crypto.pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");
  return `${salt}:${derivedKey}`;
}

function verifyPassword(password, passwordHash) {
  const [salt, storedKey] = passwordHash.split(":");
  const derivedKey = crypto.pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");
  return crypto.timingSafeEqual(Buffer.from(storedKey, "hex"), Buffer.from(derivedKey, "hex"));
}

function createSessionResponse(user) {
  return {
    userId: user.id,
    displayName: user.fullName,
    email: user.email,
    role: user.role.toLowerCase()
  };
}

router.post("/register", async (req, res) => {
  const parsed = accountSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const { fullName, email, password, role } = parsed.data;

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    return res.status(409).json({ error: "An account with this email already exists." });
  }

  const user = await prisma.user.create({
    data: {
      fullName,
      email,
      passwordHash: hashPassword(password),
      role: role.toUpperCase()
    }
  });

  const token = crypto.randomBytes(32).toString("hex");
  await prisma.$executeRaw`
    INSERT INTO "Session" (id, token, "userId", "createdAt", "expiresAt")
    VALUES (${crypto.randomUUID()}, ${token}, ${user.id}, ${new Date()}, ${new Date(Date.now() + SESSION_TTL_MS)})
  `;

  setAuthCookie(res, token, SESSION_TTL_MS / 1000);
  return res.status(201).json(createSessionResponse(user));
});

router.post("/login", async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const { email, password } = parsed.data;
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !verifyPassword(password, user.passwordHash)) {
    return res.status(401).json({ error: "Invalid email or password." });
  }

  const token = crypto.randomBytes(32).toString("hex");
  await prisma.$executeRaw`
    INSERT INTO "Session" (id, token, "userId", "createdAt", "expiresAt")
    VALUES (${crypto.randomUUID()}, ${token}, ${user.id}, ${new Date()}, ${new Date(Date.now() + SESSION_TTL_MS)})
  `;

  setAuthCookie(res, token, SESSION_TTL_MS / 1000);
  return res.json(createSessionResponse(user));
});

router.post("/logout", async (req, res) => {
  const cookies = req.headers.cookie || "";
  const token = cookies
    .split(";")
    .map((item) => item.trim())
    .find((item) => item.startsWith("gue_auth="))
    ?.split("=")[1];

  if (token) {
    await prisma.$executeRaw`
      DELETE FROM "Session" WHERE token = ${decodeURIComponent(token)}
    `;
  }

  clearAuthCookie(res);
  res.json({ ok: true });
});

router.get("/me", auth(false), async (req, res) => {
  if (!req.user) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  return res.json({
    userId: req.user.id,
    displayName: req.user.fullName,
    email: req.user.email,
    role: req.user.role
  });
});

export default router;