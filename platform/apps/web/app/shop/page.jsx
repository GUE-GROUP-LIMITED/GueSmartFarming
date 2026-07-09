import ShopClient from "./ShopClient";

export const metadata = {
  title: "Shop",
  description:
    "Order feed and fertilizer products online from Gue Smart Farming with secure checkout support.",
  alternates: {
    canonical: "/shop"
  }
};

export default function ShopPage() {
  return <ShopClient />;
}
