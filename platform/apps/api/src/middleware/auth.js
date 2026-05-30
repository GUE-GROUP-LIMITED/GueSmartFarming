import { parseCookies } from "./cookie.js";
import { prisma } from "../db.js";

export function auth(required = true) {
  return (req, res, next) => {
    const run = async () => {
      const cookies = parseCookies(req.headers.cookie || "");
      const token = cookies.gue_auth;

      if (!token) {
        if (required) {
          return res.status(401).json({ error: "Unauthorized" });
        }

        req.user = null;
        return next();
      }

      const rows = await prisma.$queryRaw`
        SELECT
          s.id AS "sessionId",
          s.token,
          s."userId",
          s."expiresAt",
          u.id AS "id",
          u."fullName",
          u.email,
          u.role
        FROM "Session" s
        INNER JOIN "User" u ON u.id = s."userId"
        WHERE s.token = ${token}
        LIMIT 1
      `;

      const session = rows[0];

      if (!session || session.expiresAt <= new Date()) {
        if (required) {
          return res.status(401).json({ error: "Unauthorized" });
        }

        req.user = null;
        return next();
      }

      req.user = {
        id: session.id,
        role: session.role.toLowerCase(),
        fullName: session.fullName,
        email: session.email
      };

      return next();
    };

    run().catch((error) => next(error));
  };
}

export function permit(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: "Forbidden" });
    }

    next();
  };
}
