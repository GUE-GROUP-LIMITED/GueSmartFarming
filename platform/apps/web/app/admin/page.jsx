import AdminDashboardClient from "./AdminDashboardClient";

export const metadata = {
  title: "Admin dashboard",
  description: "Manage Gue Smart Farming products, orders, stock, and accounts.",
  robots: { index: false, follow: false }
};

export default function AdminPage() {
  return <AdminDashboardClient />;
}
