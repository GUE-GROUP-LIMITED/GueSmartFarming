"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { contactDetails, shopProducts } from "../site-data";
import { clearSavedCart, getSavedCart, saveCart } from "../lib/cart";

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
    previewClass: mapPreviewClass(item.name)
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
          setStatusMessage("Live catalog is unavailable. Showing local product seed data.");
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
      <div className="page-hero compact-hero">
        <div className="page-hero__content">
          <p className="eyebrow">Shop</p>
          <h2>Feed shop ready for direct orders</h2>
          <p>
            We started this module from the existing website shop experience so ordering and product
            presentation already match the public-facing brand.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
        <div className="space-y-6">
          <div>
            <h3 className="section-title">Available products</h3>
            <p className="section-copy">
              Product cards are now loaded from the ecommerce API with local fallback when the
              service is offline.
            </p>
          </div>
          {statusMessage ? (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              {statusMessage}
            </div>
          ) : null}
          <div className="product-grid shop-product-grid">
            {products.map((product) => (
              <article key={product.id} className="product-card shop-product-card">
                <div className={`label-preview ${product.previewClass}`} aria-hidden="true" />
                <h3>{product.name}</h3>
                <p className="price">N{formatNaira(product.price)}</p>
                <button className="btn" type="button" onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
              </article>
            ))}
          </div>
          {isLoadingProducts ? <p className="text-sm text-slate-500">Loading products from API...</p> : null}
        </div>

        <aside className="cart-panel">
          <div>
            <h3 className="section-title">Your Cart</h3>
            <p className="section-copy">Review items here, then complete secure checkout with your account.</p>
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
            <p className="text-sm text-slate-600">Add products to continue to secure checkout.</p>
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
