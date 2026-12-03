"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { contactDetails, shopProducts } from "../site-data";
import { clearSavedCart, getSavedCart, saveCart } from "../lib/cart";
import { IconCart } from "../components/GueIcons";

function formatNaira(amount) {
  return new Intl.NumberFormat("en-NG").format(amount);
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";

function mapPreviewClass(name) {
  const lower = name.toLowerCase();

  if (lower.includes("starter")) return "label-starter";
  if (lower.includes("grower")) return "label-grower";
  if (lower.includes("fish")) return "label-fish";
  if (lower.includes("pig")) return "label-pig";
  if (lower.includes("fertilizer") || lower.includes("manure") || lower.includes("compost")) {
    return "label-fertilizer";
  }

  return "label-starter";
}

function normalizeProducts(items) {
  return items.map((item) => ({
    id: item.id,
    name: item.name,
    price: item.price,
    previewClass: mapPreviewClass(item.name),
    description: item.description
  }));
}

export default function ShopClient() {
  const router = useRouter();
  const [products, setProducts] = useState(normalizeProducts(shopProducts));
  const [cart, setCart] = useState([]);
  const [cartReady, setCartReady] = useState(false);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    setCart(getSavedCart());
    setCartReady(true);
  }, []);

  useEffect(() => {
    if (cartReady) {
      saveCart(cart);
    }
  }, [cart, cartReady]);

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      try {
        const response = await fetch(`${API_BASE_URL}/api/ecommerce/products`, {
          cache: "no-store"
        });

        if (!response.ok) {
          throw new Error("Unable to fetch products");
        }

        const payload = await response.json();

        if (active && Array.isArray(payload) && payload.length) {
          setProducts(normalizeProducts(payload));
        }
      } catch {
        if (active) {
          setStatusMessage("Our live catalog is temporarily unavailable. Showing our standard product list.");
        }
      } finally {
        if (active) {
          setIsLoadingProducts(false);
        }
      }
    }

    loadProducts();

    return () => {
      active = false;
    };
  }, []);

  function addToCart(product) {
    setCart((current) => [...current, product]);
  }

  function clearCart() {
    setCart([]);
    clearSavedCart();
  }

  function checkout() {
    if (!cart.length) {
      return;
    }

    router.push("/checkout");
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);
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

  return (
    <section className="brand-page-shell brand-page-flow">
      <p className="eyebrow shop-top-eyebrow">Shop</p>
      <div className="page-hero compact-hero shop-hero" aria-hidden="true" />

      <div className="shop-intro">
        <h2>Order quality feed and fertilizer direct from the farm</h2>
        <p>
          Browse trusted farm products, check your cart, and place an order with support from Gue
          Smart Farming.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
        <div className="space-y-6">
          {statusMessage ? (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              {statusMessage}
            </div>
          ) : null}
          <div className="grid3">
            {products.map((product) => (
              <article key={product.id}>
                <div className="pi">
                  <div className={`label-preview ${product.previewClass}`} aria-hidden="true" />
                  <div className="cart">
                    <button
                      type="button"
                      aria-label={`Add ${product.name} to cart`}
                      onClick={() => addToCart(product)}
                    >
                      <IconCart />
                    </button>
                  </div>
                </div>
                <div className="pr">
                  <span>{product.name}</span>
                  <span>N{formatNaira(product.price)}</span>
                </div>
                <p>{product.description || "Quality farm product from Gue Smart Farming."}</p>
                <button
                  className="btn btn-outline"
                  type="button"
                  style={{ marginTop: "10px", height: 34, fontSize: 12, padding: "0 16px" }}
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </button>
              </article>
            ))}
          </div>
          {isLoadingProducts ? <p className="text-sm text-slate-500">Loading products...</p> : null}
        </div>

        <aside className="cart-panel">
          <div>
            <h3 className="section-title">Your Cart</h3>
            <p className="section-copy">Review items here, then complete checkout with your account.</p>
          </div>

          <div className="cart-box">
            {cartSummary.length ? (
              <>
                {cartSummary.map((item) => (
                  <div key={item.id} className="cart-item">
                    <span>
                      {item.name} x {item.quantity}
                    </span>
                    <strong>N{formatNaira(item.price * item.quantity)}</strong>
                  </div>
                ))}
                <div className="cart-total">Total: N{formatNaira(total)}</div>
              </>
            ) : (
              <p className="cart-empty">No items yet.</p>
            )}
          </div>

          <div className="cart-actions">
            <button className="btn" type="button" onClick={checkout} disabled={!cart.length}>
              Checkout
            </button>
            <button className="btn btn-outline" type="button" onClick={clearCart}>
              Clear Cart
            </button>
          </div>

          {!cart.length ? (
            <p className="text-sm text-slate-600">Add products to continue to checkout.</p>
          ) : null}

          <div className="contact-card support-panel">
            <h4 className="support-panel__title">Order support</h4>
            <p>{contactDetails.address}</p>
            <a href={contactDetails.phoneHref}>{contactDetails.phoneLabel}</a>
            <a href={contactDetails.emailHref}>Send Email</a>
            <a href={contactDetails.whatsappHref} target="_blank" rel="noreferrer">
              Chat on WhatsApp
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
