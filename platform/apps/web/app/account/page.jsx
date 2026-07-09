import { Suspense } from "react";
import AccountClient from "./AccountClient";

export const metadata = {
  title: "Account",
  description: "Sign in or create a customer or farmer account.",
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
    <Suspense fallback={<div className="text-sm text-slate-600">Loading account...</div>}>
      <AccountClient />
    </Suspense>
  );
}
