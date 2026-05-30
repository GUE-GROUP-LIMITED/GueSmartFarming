import { Suspense } from "react";
import AccountClient from "./AccountClient";

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="text-sm text-slate-600">Loading account...</div>}>
      <AccountClient />
    </Suspense>
  );
}
