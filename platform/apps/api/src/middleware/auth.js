import { prisma } from "../db.js";
import { parseCookies } from "./cookie.js";

export function auth(required = true, prismaClient = prisma) {
  return (req, res, next) => {
    const token = parseCookies(req.headers.cookie || "").gue_auth;

    if (!token) {
      if (required) return res.status(401).json({ error: "Unauthorized" });
      req.user = null;
      return next();
    }

    prismaClient.session
      .findUnique({ where: { token }, include: { user: true } })
      .then(async (session) => {
        if (!session || session.expiresAt <= new Date() || !session.user.isActive) {
          if (session) {
            await prismaClient.session.deleteMany({ where: { token } });
          }
          if (required) return res.status(401).json({ error: "Unauthorized" });
          req.user = null;
          return next();
        }

        req.user = {
          id: session.user.id,
          sessionId: session.id,
          role: session.user.role.toLowerCase().replaceAll("_", "-"),
          fullName: session.user.fullName,
          email: session.user.email
        };
        return next();
      })
      .catch(next);
  };
}

export function permit(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: "Forbidden" });
    }

    return next();
  };
}
