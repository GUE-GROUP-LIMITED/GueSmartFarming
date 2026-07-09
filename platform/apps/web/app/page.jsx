import HomeClient from "./HomeClient";

export const metadata = {
  title: "Home",
  description:
    "Smart farming solutions in Nigeria covering crop production, livestock, aquaculture, feed milling, and fertilizer systems.",
  alternates: {
    canonical: "/"
  }
};

export default function HomePage() {
  return <HomeClient />;
}
