"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getClientSession } from "../lib/session";
import { clearSavedCart, getSavedCart } from "../lib/cart";
import { contactDetails } from "../site-data";
import { IconUser } from "../components/GueIcons";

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
      const confirmedTotal = Number(payload.invoice?.amount);
      const totalMessage = Number.isFinite(confirmedTotal) ? ` Confirmed total: N${formatNaira(confirmedTotal)}.` : "";
      setMessage(`Order submitted successfully.${totalMessage} Our team will contact you for delivery confirmation and payment.`);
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
      <div className="sec" style={{ paddingTop: 0, marginBottom: "2rem" }}>
        <span className="tag">Checkout</span>
        <h1>Complete your order</h1>
        <p className="brand-page-copy" style={{ margin: "14px auto 0", maxWidth: "44rem" }}>
          Use your account to place a real order. Your cart is saved until checkout is complete.
        </p>
      </div>

      <div className="checkout-steps">
        <span className="checkout-step on"><i>1</i> Review items</span>
        <span className="checkout-step-sep">→</span>
        <span className="checkout-step on"><i>2</i> Delivery details</span>
        <span className="checkout-step-sep">→</span>
        <span className="checkout-step"><i>3</i> Order placed</span>
      </div>

      {orderId ? (
        <article className="access-card" style={{ maxWidth: "40rem", margin: "0 auto" }}>
          <h3>Order submitted</h3>
          <p className="section-copy">
            Your order was created successfully. Our team will contact you for delivery confirmation.
          </p>
          <p className="auth-success">
            Order reference: <strong>{orderId}</strong>
          </p>
          <div className="hero-actions" style={{ justifyContent: "center" }}>
            <Link href="/shop" className="btn l">Continue Shopping</Link>
            <Link href="/portal" className="btn btn-outline">Open Farmer Portal</Link>
          </div>
        </article>
      ) : null}

      {!cart.length && !orderId ? (
        <article className="access-card" style={{ maxWidth: "40rem", margin: "0 auto" }}>
          <h3>Your cart is empty</h3>
          <p className="section-copy">Add products before proceeding to checkout.</p>
          <div className="hero-actions" style={{ justifyContent: "center" }}>
            <Link href="/shop" className="btn l">Browse Products</Link>
            <Link href="/account" className="btn btn-outline">Sign In</Link>
          </div>
        </article>
      ) : null}

      {cart.length && !orderId ? (
        <div className="checkout-grid">
          <article className="access-card">
            <h3>Delivery details</h3>

            {isSessionLoading ? (
              <p className="auth-note">Checking your account session…</p>
            ) : null}

            {!isSessionLoading && !session ? (
              <div className="space-y-4">
                <div className="checkout-note">
                  <IconUser />
                  <span>
                    You need an account to place this order. Create an account or sign in to
                    continue — your cart stays saved.
                  </span>
                </div>
                <div className="hero-actions">
                  <Link href="/account?next=%2Fcheckout&mode=create" className="btn l">
                    Create Account
                  </Link>
                  <Link href="/account?next=%2Fcheckout&mode=signin" className="btn btn-outline">
                    Sign In
                  </Link>
                </div>
              </div>
            ) : null}

            {!isSessionLoading && session ? (
              <div className="space-y-4">
                <span className="session-chip">
                  <i /> Signed in as {session.displayName}
                </span>

                <div className="auth-field checkout-field">
                  <label htmlFor="checkout-delivery-address">Delivery Address</label>
                  <textarea
                    id="checkout-delivery-address"
                    rows={4}
                    value={deliveryAddress}
                    onChange={(event) => setDeliveryAddress(event.target.value)}
                    placeholder="Enter your full delivery address"
                  />
                </div>

                <label className="recurring-row" htmlFor="checkout-recurring-order">
                  <input
                    id="checkout-recurring-order"
                    type="checkbox"
                    checked={recurring}
                    onChange={(event) => setRecurring(event.target.checked)}
                  />
                  Make this a recurring order — we will restock you on a schedule.
                </label>

                <div className="hero-actions">
                  <button
                    className="btn l"
                    type="button"
                    onClick={placeOrder}
                    disabled={isSubmitting}
                    style={{ height: 46, fontSize: 14 }}
                  >
                    {isSubmitting ? "Submitting order..." : "Place Order"}
                  </button>
                  <Link href="/shop" className="btn btn-outline">Back to Shop</Link>
                </div>
              </div>
            ) : null}

            {message ? (
              <p className={messageType === "error" ? "auth-error" : "auth-success"}>
                {message}
              </p>
            ) : null}
          </article>

          <aside className="cart-panel">
            <div>
              <h3 className="section-title">Order Summary</h3>
              <p className="section-copy">Review your selected items before placing the order.</p>
            </div>

            <div className="cart-box">
              <div className="summary-lines">
                {cartSummary.map((item) => (
                  <div key={item.id} className="summary-line">
                    <span>
                      {item.name} <strong>× {item.quantity}</strong>
                    </span>
                    <strong>N{formatNaira((item.price || 0) * item.quantity)}</strong>
                  </div>
                ))}
              </div>
              <div className="summary-total">
                <span>Total</span>
                <span>N{formatNaira(total)}</span>
              </div>
            </div>

            <div className="contact-card support-panel">
              <h4 className="support-panel__title">Need help with your order?</h4>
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
