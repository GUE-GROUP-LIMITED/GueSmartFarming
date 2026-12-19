import express from "express";
import crypto from "node:crypto";
import { promisify } from "node:util";
import { z } from "zod";
import { prisma } from "../db.js";
import { asyncRoute } from "../middleware/async.js";
import { auth } from "../middleware/auth.js";
import { clearAuthCookie, parseCookies, setAuthCookie } from "../middleware/cookie.js";

const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7;
const pbkdf2 = promisify(crypto.pbkdf2);
const accountSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(255),
  password: z.string().min(8).max(200),
  role: z.enum(["customer", "farmer"]).default("customer")
});
const loginSchema = z.object({
  email: z.string().trim().email().max(255),
  password: z.string().min(1).max(200)
});
const changePasswordSchema = z.object({
  currentPassword: z.string().min(1).max(200),
  newPassword: z.string().min(8).max(200)
});

export async function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const derivedKey = (await pbkdf2(password, salt, 100000, 64, "sha512")).toString("hex");
  return `${salt}:${derivedKey}`;
}

export async function verifyPassword(password, passwordHash) {
  const [salt, storedKey] = String(passwordHash || "").split(":");
  if (!salt || !storedKey || !/^[a-f\d]{128}$/i.test(storedKey)) return false;

  const derivedKey = await pbkdf2(password, salt, 100000, 64, "sha512");
  const expected = Buffer.from(storedKey, "hex");
  return expected.length === derivedKey.length && crypto.timingSafeEqual(expected, derivedKey);
}

function publicUser(user) {
  return {
    userId: user.id,
    displayName: user.fullName,
    email: user.email,
    role: user.role.toLowerCase().replaceAll("_", "-")
  };
}

async function createSession(prismaClient, user, res) {
  const token = crypto.randomBytes(32).toString("hex");
  await prismaClient.session.create({
    data: {
      token,
      userId: user.id,
      expiresAt: new Date(Date.now() + SESSION_TTL_MS)
    }
  });
  setAuthCookie(res, token, SESSION_TTL_MS / 1000);
  return publicUser(user);
}

export function createAuthRouter(prismaClient = prisma) {
  const router = express.Router();

  router.post("/register", asyncRoute(async (req, res) => {
    const parsed = accountSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });

    const { fullName, password, role } = parsed.data;
    const email = parsed.data.email.toLowerCase();
    const existingUser = await prismaClient.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ error: "An account with this email already exists." });
    }

    const user = await prismaClient.user.create({
      data: { fullName, email, passwordHash: await hashPassword(password), role: role.toUpperCase() }
    });
    return res.status(201).json(await createSession(prismaClient, user, res));
  }));

  router.post("/login", asyncRoute(async (req, res) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });

    const email = parsed.data.email.toLowerCase();
    const user = await prismaClient.user.findUnique({ where: { email } });
    if (!user || !user.isActive || !(await verifyPassword(parsed.data.password, user.passwordHash))) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    return res.json(await createSession(prismaClient, user, res));
  }));

  router.post("/logout", asyncRoute(async (req, res) => {
    const token = parseCookies(req.headers.cookie || "").gue_auth;
    if (token) await prismaClient.session.deleteMany({ where: { token } });
    clearAuthCookie(res);
    return res.json({ ok: true });
  }));

  router.get("/me", auth(false, prismaClient), (req, res) => {
    if (!req.user) return res.status(401).json({ error: "Unauthorized" });
    return res.json({
      userId: req.user.id,
      displayName: req.user.fullName,
      email: req.user.email,
      role: req.user.role
    });
  });

  router.post("/password", auth(true, prismaClient), asyncRoute(async (req, res) => {
    const parsed = changePasswordSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });

    const user = await prismaClient.user.findUnique({ where: { id: req.user.id } });
    if (!user || !(await verifyPassword(parsed.data.currentPassword, user.passwordHash))) {
      return res.status(400).json({ error: "Current password is incorrect." });
    }

    await prismaClient.user.update({
      where: { id: user.id },
      data: { passwordHash: await hashPassword(parsed.data.newPassword) }
    });
    await prismaClient.session.deleteMany({
      where: { userId: user.id, id: { not: req.user.sessionId } }
    });
    return res.json({ ok: true });
  }));

  return router;
}

export default createAuthRouter();
