import { siteUrl } from "./site-config";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/about", "/feed", "/farm", "/fertilizer", "/shop", "/contact", "/privacy", "/terms"],
        disallow: ["/account", "/checkout", "/dashboard", "/erp", "/portal"]
      }
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl
  };
}
