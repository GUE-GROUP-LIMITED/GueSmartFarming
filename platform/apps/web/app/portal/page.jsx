import PortalClient from "./PortalClient";

export const metadata = {
  title: "Farmer Portal",
  description: "Secure farmer portal for account profile, invoices, and order visibility.",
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
