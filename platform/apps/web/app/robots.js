const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.guesmartfarming.com";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/about", "/feed", "/farm", "/fertilizer", "/shop", "/contact", "/privacy", "/terms"],
        disallow: ["/account", "/admin", "/checkout", "/dashboard", "/erp", "/portal"]
      }
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl
  };
}
