export default function manifest() {
  return {
    name: "Gue Smart Farming Limited",
    short_name: "Gue Farming",
    description:
      "Integrated feed production, livestock farming, aquaculture, and fertilizer systems in Nigeria.",
    start_url: "/",
    display: "standalone",
    background_color: "#071b3a",
    theme_color: "#071b3a",
    lang: "en-NG",
    icons: [
      {
        src: "/gue-icon-192.png",
        sizes: "192x192",
        type: "image/png"
      },
      {
        src: "/gue-icon-512.png",
        sizes: "512x512",
        type: "image/png"
      }
    ]
  };
}
