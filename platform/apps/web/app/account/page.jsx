import { Suspense } from "react";
import AccountClient from "./AccountClient";

export const metadata = {
  title: "Account",
  description: "Sign in or create an account to place orders and view your records.",
  alternates: {
    canonical: "/account"
  },
  robots: {
    index: false,
    follow: false
  }
};

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="text-sm text-slate-600">Loading account details...</div>}>
      <AccountClient />
    </Suspense>
  );
}
