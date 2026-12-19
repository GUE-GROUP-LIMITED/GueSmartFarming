import ProtectedShell from "../components/ProtectedShell";
import DashboardClient from "./DashboardClient";

export const metadata = {
  title: "Dashboard",
  description: "Account summary for orders, payments, stock, and deliveries.",
  alternates: {
    canonical: "/dashboard"
  },
  robots: {
    index: false,
    follow: false
  }
};

export default function DashboardPage() {
  return (
    <ProtectedShell
      title="Sign in to continue"
      allowedRoles={["customer", "farmer", "staff", "admin"]}
    >
      <DashboardClient />
    </ProtectedShell>
  );
}
