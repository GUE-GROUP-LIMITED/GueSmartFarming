export default function manifest() {
  return {
    name: "Gue Smart Farming Limited",
    short_name: "Gue Farming",
    description:
      "Integrated feed production, livestock farming, aquaculture, and fertilizer systems in Nigeria.",
    start_url: "/",
    display: "standalone",
    background_color: "#fafafa",
    theme_color: "#4aa81c",
    lang: "en-NG",
    icons: [
      {
        src: "/logo-packaging-final.png",
        sizes: "192x192",
        type: "image/png"
      },
      {
        src: "/logo-packaging-final.png",
        sizes: "512x512",
        type: "image/png"
      }
    ]
  };
}
