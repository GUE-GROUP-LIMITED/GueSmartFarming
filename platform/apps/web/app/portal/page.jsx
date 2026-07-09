import PortalClient from "./PortalClient";

export const metadata = {
  title: "Farmer Portal",
  description: "Farmer portal for account details, invoices, and order history.",
  alternates: {
    canonical: "/portal"
  },
  robots: {
    index: false,
    follow: false
  }
};

export default function PortalPage() {
  return <PortalClient />;
}
