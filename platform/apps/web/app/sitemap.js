const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.guesmartfarming.com";

const publicRoutes = [
  { path: "", priority: 1.0, changeFrequency: "weekly" },
  { path: "/about", priority: 0.9, changeFrequency: "monthly" },
  { path: "/feed", priority: 0.9, changeFrequency: "weekly" },
  { path: "/farm", priority: 0.85, changeFrequency: "weekly" },
  { path: "/fertilizer", priority: 0.85, changeFrequency: "weekly" },
  { path: "/shop", priority: 0.95, changeFrequency: "daily" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.4, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.4, changeFrequency: "yearly" }
];

export default function sitemap() {
  const lastModified = new Date();

  return publicRoutes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority
  }));
}
