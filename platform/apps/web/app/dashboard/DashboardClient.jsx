"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { API_BASE_URL } from "../lib/products";

function money(value) {
  return new Intl.NumberFormat("en-NG", { maximumFractionDigits: 2 }).format(Number(value || 0));
}

function statusLabel(status) {
  return String(status || "").toLowerCase().replaceAll("_", " ");
}

export default function DashboardClient() {
  const [orders, setOrders] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch(`${API_BASE_URL}/api/portal/orders`, { credentials: "include", cache: "no-store" }),
      fetch(`${API_BASE_URL}/api/portal/invoices`, { credentials: "include", cache: "no-store" })
    ])
      .then(async ([orderResponse, invoiceResponse]) => {
        if (!orderResponse.ok || !invoiceResponse.ok) throw new Error("We could not load your account summary.");
        const [orderRows, invoiceRows] = await Promise.all([orderResponse.json(), invoiceResponse.json()]);
        if (!active) return;
        setOrders(Array.isArray(orderRows) ? orderRows : []);
        setInvoices(Array.isArray(invoiceRows) ? invoiceRows : []);
      })
      .catch((requestError) => {
        if (active) setError(requestError instanceof Error ? requestError.message : "We could not load your account summary.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, []);

  const paidInvoices = invoices.filter((invoice) => String(invoice.status).toLowerCase() === "paid").length;
  const activeOrders = orders.filter((order) => !["DELIVERED", "CANCELLED"].includes(order.status)).length;

  return (
    <section className="brand-page-shell brand-page-flow">
      <div className="page-hero compact-hero">
        <div className="page-hero__content">
          <p className="eyebrow">Your account</p>
          <h2>Orders and invoices, together in one place</h2>
          <p>Track order progress and review the invoices linked to your account.</p>
        </div>
      </div>

      {error ? <p className="auth-error" role="alert">{error}</p> : null}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <article className="card"><h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Total orders</h3><p className="mt-2 text-2xl font-bold text-gue-deep">{loading ? "…" : orders.length}</p></article>
        <article className="card"><h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">In progress</h3><p className="mt-2 text-2xl font-bold text-gue-deep">{loading ? "…" : activeOrders}</p></article>
        <article className="card"><h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Invoices</h3><p className="mt-2 text-2xl font-bold text-gue-deep">{loading ? "…" : invoices.length}</p></article>
        <article className="card"><h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Paid invoices</h3><p className="mt-2 text-2xl font-bold text-emerald-700">{loading ? "…" : paidInvoices}</p></article>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <article className="card space-y-4">
          <div className="flex items-center justify-between gap-3"><h3 className="text-lg font-semibold text-gue-deep">Recent orders</h3><Link className="text-sm font-semibold text-emerald-800 underline" href="/shop">Shop products</Link></div>
          {orders.length ? orders.slice(0, 8).map((order) => (
            <div key={order.id} className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
              <div><strong className="block text-sm text-slate-800">{order.id}</strong><span className="text-xs text-slate-500">{new Intl.DateTimeFormat("en-NG", { dateStyle: "medium" }).format(new Date(order.createdAt))}</span></div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold capitalize text-emerald-800">{statusLabel(order.status)}</span>
            </div>
          )) : <p className="text-sm text-slate-600">{loading ? "Loading your orders…" : "You have not placed an order yet."}</p>}
        </article>

        <article className="card space-y-4">
          <h3 className="text-lg font-semibold text-gue-deep">Invoices</h3>
          {invoices.length ? invoices.slice(0, 8).map((invoice) => (
            <div key={invoice.id} className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
              <div><strong className="block text-sm text-slate-800">{invoice.id}</strong><span className="text-xs text-slate-500">Order {invoice.order?.id || "—"}</span></div>
              <div className="text-right"><strong className="block text-sm text-slate-800">N{money(invoice.amount)}</strong><span className="text-xs capitalize text-slate-500">{invoice.status}</span></div>
            </div>
          )) : <p className="text-sm text-slate-600">{loading ? "Loading your invoices…" : "Invoices appear here after an order is placed."}</p>}
        </article>
      </div>
    </section>
  );
}
