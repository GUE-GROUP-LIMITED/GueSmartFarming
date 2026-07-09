import CheckoutClient from "./CheckoutClient";

export const metadata = {
  title: "Checkout",
  description: "Checkout for feed and fertilizer orders.",
  alternates: {
    canonical: "/checkout"
  },
  robots: {
    index: false,
    follow: false
  }
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
