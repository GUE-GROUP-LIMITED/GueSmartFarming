export function auth(required = true) {
  return (req, res, next) => {
    const role = req.header("x-role") || "farmer";
    const userId = req.header("x-user-id") || "demo-user";

    if (required && !userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    req.user = {
      id: userId,
      role
    };

    next();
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
