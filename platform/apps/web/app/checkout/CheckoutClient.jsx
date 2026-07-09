"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getClientSession } from "../lib/session";
import { clearSavedCart, getSavedCart } from "../lib/cart";
import { contactDetails } from "../site-data";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";

function formatNaira(amount) {
  return new Intl.NumberFormat("en-NG").format(amount);
}

function getApiError(payload, fallback) {
  if (!payload) return fallback;
  if (typeof payload.error === "string") return payload.error;

  if (payload.error?.formErrors?.length) {
    return payload.error.formErrors.join("; ");
  }

  if (payload.error?.fieldErrors) {
    const parts = Object.values(payload.error.fieldErrors)
      .flat()
      .filter(Boolean);

    if (parts.length) {
      return parts.join("; ");
    }
  }

  return fallback;
}

export default function CheckoutClient() {
  const [cart, setCart] = useState([]);
  const [session, setSession] = useState(null);
  const [isSessionLoading, setIsSessionLoading] = useState(true);
  const [deliveryAddress, setDeliveryAddress] = useState(contactDetails.address);
  const [recurring, setRecurring] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    setCart(getSavedCart());

    getClientSession()
      .then(setSession)
      .finally(() => setIsSessionLoading(false));
  }, []);

  const cartSummary = useMemo(() => {
    return cart.reduce((acc, item) => {
      const row = acc.find((entry) => entry.id === item.id);

      if (row) {
        row.quantity += 1;
      } else {
        acc.push({ ...item, quantity: 1 });
      }

      return acc;
    }, []);
  }, [cart]);

  const total = cart.reduce((sum, item) => sum + (item.price || 0), 0);

  async function placeOrder() {
    if (!cart.length || !session || isSubmitting) {
      return;
    }

    const cleanAddress = deliveryAddress.trim();

    if (!cleanAddress) {
      setMessageType("error");
      setMessage("Delivery address is required.");
      return;
    }

    const items = cart.reduce((acc, item) => {
      const existing = acc.find((entry) => entry.productId === item.id);

      if (existing) {
        existing.quantity += 1;
      } else {
        acc.push({ productId: item.id, quantity: 1 });
      }

      return acc;
    }, []);

    try {
      setIsSubmitting(true);
      setMessage("");
      setOrderId("");

      const response = await fetch(`${API_BASE_URL}/api/ecommerce/orders`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          items,
          deliveryAddress: cleanAddress,
          recurring
        })
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(getApiError(payload, "Unable to place order right now."));
      }

      setOrderId(payload.id);
      setMessageType("success");
      setMessage("Order submitted successfully. Our team will contact you for delivery confirmation.");
      setCart([]);
      clearSavedCart();
    } catch (error) {
      setMessageType("error");
      setMessage(error instanceof Error ? error.message : "Unable to place order right now.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="brand-page-shell brand-page-flow">
      <div className="page-hero compact-hero">
        <div className="page-hero__content">
          <p className="eyebrow">Checkout</p>
          <h2>Complete your order</h2>
          <p>Use your account to place a real order. Your cart is saved until checkout is complete.</p>
        </div>
      </div>

      {orderId ? (
        <article className="access-card">
          <h3>Order submitted</h3>
          <p className="section-copy">
            Your order was created successfully. Keep this reference for support updates.
          </p>
          <p className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
            Order reference: <strong>{orderId}</strong>
          </p>
          <div className="hero-actions">
            <Link href="/shop" className="btn">Continue Shopping</Link>
          </div>
        </article>
      ) : null}

      {!cart.length ? (
        <article className="access-card">
          <h3>Your cart is empty</h3>
          <p className="section-copy">Add products before proceeding to checkout.</p>
          <div className="hero-actions">
            <Link href="/shop" className="btn">Browse Products</Link>
            <Link href="/shop" className="btn btn-outline">Open Shop Page</Link>
          </div>
        </article>
      ) : null}

      {cart.length ? (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
          <div className="space-y-6">
            <article className="access-card">
              <h3>Order details</h3>
              {isSessionLoading ? (
                <p className="text-sm text-slate-600">Checking account session...</p>
              ) : null}

              {!isSessionLoading && !session ? (
                <div className="space-y-4">
                  <p className="section-copy">
                    You need an account to place this order. Create an account or sign in to continue.
                  </p>
                  <div className="hero-actions">
                    <Link href="/account?next=%2Fcheckout&mode=create" className="btn">Create Account</Link>
                    <Link href="/account?next=%2Fcheckout&mode=signin" className="btn btn-outline">Sign In</Link>
                  </div>
                </div>
              ) : null}

              {!isSessionLoading && session ? (
                <div className="space-y-4">
                  <p className="text-sm text-slate-700">
                    Signed in as <strong>{session.displayName}</strong> ({session.email})
                  </p>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700" htmlFor="checkout-delivery-address">
                      Delivery Address
                    </label>
                    <textarea
                      id="checkout-delivery-address"
                      className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-700 focus:border-emerald-600 focus:outline-none"
                      rows={4}
                      value={deliveryAddress}
                      onChange={(event) => setDeliveryAddress(event.target.value)}
                    />
                  </div>

                  <label className="flex items-center gap-2 text-sm text-slate-700" htmlFor="checkout-recurring-order">
                    <input
                      id="checkout-recurring-order"
                      type="checkbox"
                      checked={recurring}
                      onChange={(event) => setRecurring(event.target.checked)}
                    />
                    Make this a recurring order
                  </label>

                  <div className="hero-actions">
                    <button className="btn" type="button" onClick={placeOrder} disabled={isSubmitting}>
                      {isSubmitting ? "Submitting order..." : "Place Order"}
                    </button>
                    <Link href="/shop" className="btn btn-outline">Back to Shop</Link>
                  </div>
                </div>
              ) : null}

              {message ? (
                <p
                  className={`rounded-md px-3 py-2 text-sm ${
                    messageType === "error"
                      ? "border border-red-200 bg-red-50 text-red-700"
                      : "border border-emerald-200 bg-emerald-50 text-emerald-700"
                  }`}
                >
                  {message}
                </p>
              ) : null}

              {orderId ? (
                <div className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
                  Order reference: <strong>{orderId}</strong>
                </div>
              ) : null}
            </article>
          </div>

          <aside className="cart-panel">
            <div>
              <h3 className="section-title">Order summary</h3>
              <p className="section-copy">Review your selected items before placing the order.</p>
            </div>

            <div className="cart-box">
              {cartSummary.map((item) => (
                <div key={item.id} className="cart-item">
                  <span>{item.name} x {item.quantity}</span>
                  <strong>N{formatNaira((item.price || 0) * item.quantity)}</strong>
                </div>
              ))}
              <div className="cart-total">Total: N{formatNaira(total)}</div>
            </div>

            <div className="contact-card">
              <h4>Need help with your order?</h4>
              <p>{contactDetails.address}</p>
              <a href={contactDetails.phoneHref}>{contactDetails.phoneLabel}</a>
              <a href={contactDetails.emailHref}>Send Email</a>
              <a href={contactDetails.whatsappHref} target="_blank" rel="noreferrer">
                Chat on WhatsApp
              </a>
            </div>
          </aside>
        </div>
      ) : null}
    </section>
  );
}
