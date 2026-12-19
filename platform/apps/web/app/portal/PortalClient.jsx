"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getClientSession } from "../lib/session";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";

function formatNaira(amount) {
  return new Intl.NumberFormat("en-NG").format(amount);
}

export default function PortalClient() {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [invoices, setInvoices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadPortalData() {
      try {
        setError("");
        const currentSession = await getClientSession();
        if (!active) return;

        setSession(currentSession);

        if (!currentSession?.userId || !currentSession?.role) {
          setIsLoading(false);
          return;
        }

        const [profileResponse, invoicesResponse] = await Promise.all([
          fetch(`${API_BASE_URL}/api/portal/profile`, {
            credentials: "include",
            cache: "no-store"
          }),
          fetch(`${API_BASE_URL}/api/portal/invoices`, {
            credentials: "include",
            cache: "no-store"
          })
        ]);

        if (!profileResponse.ok || !invoicesResponse.ok) {
          throw new Error("Unable to fetch portal data");
        }

        const [profilePayload, invoicesPayload] = await Promise.all([
          profileResponse.json(),
          invoicesResponse.json()
        ]);

        if (!active) return;

        setProfile(profilePayload);
        setInvoices(Array.isArray(invoicesPayload) ? invoicesPayload : []);
      } catch {
        if (active) {
          setError("Your account details are temporarily unavailable. Please sign in again or contact support.");
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    loadPortalData();

    return () => {
      active = false;
    };
  }, []);

  if (!session) {
    return (
      <section className="brand-page-shell brand-page-flow">
        <div className="page-hero compact-hero">
          <div className="page-hero__content">
            <p className="eyebrow">Farmer Portal</p>
            <h2>Find feeds, track your animals, and manage your farm account</h2>
            <p>
              Use the portal to review feed options, keep order records, and continue to your
              farm account after signing in or creating an account.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <article className="card">
            <h3 className="text-xl font-semibold text-gue-deep">Feed guidance</h3>
            <p className="mt-2 text-sm text-slate-700">See feed options for poultry, fish, pigs, and fertilizer products in one place.</p>
          </article>
          <article className="card">
            <h3 className="text-xl font-semibold text-gue-deep">Grow your output</h3>
            <p className="mt-2 text-sm text-slate-700">Keep track of orders and account records while you plan feed and production needs.</p>
          </article>
          <article className="card">
            <h3 className="text-xl font-semibold text-gue-deep">Start here</h3>
            <p className="mt-2 text-sm text-slate-700">Create an account or sign in to continue to your farm profile and records.</p>
          </article>
        </div>

        <div className="hero-actions">
          <Link href="/account" className="btn">Sign In or Create Account</Link>
          <Link href="/shop" className="btn btn-outline">Go to Shop</Link>
        </div>
      </section>
    );
  }

  const paidInvoices = invoices.filter((invoice) => invoice.status === "paid").length;
  const unpaidInvoices = invoices.filter((invoice) => invoice.status !== "paid").length;

  return (
    <section className="brand-page-shell brand-page-flow">
      <div className="page-hero compact-hero">
        <div className="page-hero__content">
          <p className="eyebrow">Farmer portal</p>
          <h2>Account, feed records, and order history in one place</h2>
          <p>
            Signed-in farmers can review their profile details, invoices, and order history here.
          </p>
        </div>
      </div>

      {error ? (
        <div className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {error}
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <article className="card">
          <h3 className="text-sm uppercase tracking-wide text-slate-500">Account Type</h3>
          <p className="mt-2 text-xl font-bold text-gue-deep">
            {profile?.accountType || (isLoading ? "Loading..." : "N/A")}
          </p>
        </article>
        <article className="card">
          <h3 className="text-sm uppercase tracking-wide text-slate-500">Invoice Count</h3>
          <p className="mt-2 text-xl font-bold text-gue-deep">{isLoading ? "..." : invoices.length}</p>
        </article>
        <article className="card">
          <h3 className="text-sm uppercase tracking-wide text-slate-500">Paid</h3>
          <p className="mt-2 text-xl font-bold text-emerald-700">{isLoading ? "..." : paidInvoices}</p>
        </article>
        <article className="card">
          <h3 className="text-sm uppercase tracking-wide text-slate-500">Pending</h3>
          <p className="mt-2 text-xl font-bold text-amber-700">{isLoading ? "..." : unpaidInvoices}</p>
        </article>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <article className="card space-y-3">
          <h3 className="text-xl font-semibold text-gue-deep">Profile Details</h3>
          {profile?.features?.length ? (
            <ul className="space-y-2 text-sm text-slate-700">
              {profile.features.map((feature) => (
                <li key={feature}>• {feature}</li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-600">No account details available yet.</p>
          )}
        </article>

        <article className="card space-y-3">
          <h3 className="text-xl font-semibold text-gue-deep">Recent Invoices</h3>
          {invoices.length ? (
            <div className="space-y-3">
              {invoices.map((invoice) => (
                <div key={invoice.id} className="rounded-lg border border-slate-200 p-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-slate-800">{invoice.id}</p>
                    <span className="rounded-full bg-slate-100 px-2 py-1 text-xs uppercase tracking-wide text-slate-700">
                      {invoice.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-700">Amount: N{formatNaira(Number(invoice.amount))}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-600">No invoice records available yet.</p>
          )}
        </article>
      </div>
    </section>
  );
}
