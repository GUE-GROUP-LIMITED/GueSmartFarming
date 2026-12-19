"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { contactDetails, shopProducts } from "../site-data";
import { clearSavedCart, getSavedCart, saveCart } from "../lib/cart";
import { loadProducts as loadCatalogProducts, normalizeProduct } from "../lib/products";
import { IconCart, IconLeaf, IconPin, IconSparkle } from "../components/GueIcons";

function formatNaira(amount) {
  return new Intl.NumberFormat("en-NG").format(amount);
}

const CATEGORY_ORDER = ["All", "Feed", "Fertilizer", "Other"];

const PERKS = [
  {
    icon: IconLeaf,
    title: "Farm-direct quality",
    text: "Feed and fertilizer made on our own farms, not resold stock."
  },
  {
    icon: IconSparkle,
    title: "Checked before dispatch",
    text: "Every batch is weighed, sealed, and quality-checked first."
  },
  {
    icon: IconPin,
    title: "Delivery across the region",
    text: "We deliver to farms and homes across Benue and nearby states."
  }
];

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

function categoryOf(name = "") {
  const lower = name.toLowerCase();

  if (/feed|starter|grower|poultry|fish|pig/.test(lower)) return "Feed";
  if (/fertilizer|manure|compost/.test(lower)) return "Fertilizer";

  return "Other";
}

export default function ShopClient() {
  const router = useRouter();
  const [products, setProducts] = useState(shopProducts.map((item) => ({
    ...normalizeProduct(item),
    previewClass: mapPreviewClass(item.name)
  })));
  const [cart, setCart] = useState([]);
  const [cartReady, setCartReady] = useState(false);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [statusMessage, setStatusMessage] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");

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
        const payload = await loadCatalogProducts();
        if (active) setProducts(payload.map((item) => ({ ...item, previewClass: mapPreviewClass(item.name) })));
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

  function changeQty(id, delta) {
    setCart((current) => {
      if (delta > 0) {
        const product = products.find((item) => item.id === id);
        return product ? [...current, product] : current;
      }

      const index = current.map((item) => item.id).lastIndexOf(id);
      if (index === -1) return current;

      return [...current.slice(0, index), ...current.slice(index + 1)];
    });
  }

  function removeFromCart(id) {
    setCart((current) => current.filter((item) => item.id !== id));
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

  const categories = useMemo(() => {
    return CATEGORY_ORDER.filter(
      (entry) => entry === "All" || products.some((product) => categoryOf(product.name) === entry)
    );
  }, [products]);

  const visibleProducts = useMemo(() => {
    const filtered = products.filter(
      (product) => category === "All" || categoryOf(product.name) === category
    );

    if (sort === "price-asc") {
      return [...filtered].sort((a, b) => a.price - b.price);
    }

    if (sort === "price-desc") {
      return [...filtered].sort((a, b) => b.price - a.price);
    }

    return filtered;
  }, [products, category, sort]);

  return (
    <section className="brand-page-shell brand-page-flow">
      <div className="sec" style={{ paddingTop: 0, marginBottom: "1.4rem" }}>
        <span className="tag">Shop</span>
        <h1>Fresh farm products, ready to order</h1>
        <p className="brand-page-copy" style={{ margin: "14px auto 0", maxWidth: "44rem" }}>
          Browse trusted feed and fertilizer, build your cart, and order direct from Gue Smart
          Farming.
        </p>
      </div>

      <div className="shop-perks">
        {PERKS.map((perk) => {
          const Icon = perk.icon;
          return (
            <div className="shop-perk" key={perk.title}>
              <Icon />
              <div>
                <b>{perk.title}</b>
                <span>{perk.text}</span>
              </div>
            </div>
          );
        })}
      </div>

      {statusMessage ? <p className="auth-note">{statusMessage}</p> : null}

      <div className="shop-toolbar">
        <div className="role-chips" role="tablist" aria-label="Product categories">
          {categories.map((entry) => (
            <button
              key={entry}
              type="button"
              role="tab"
              aria-selected={category === entry}
              className={`role-chip${category === entry ? " on" : ""}`}
              onClick={() => setCategory(entry)}
            >
              {entry}
            </button>
          ))}
        </div>
        <div className="shop-toolbar-right" style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
          <span className="shop-count">
            {isLoadingProducts ? "Loading…" : `${visibleProducts.length} product${visibleProducts.length === 1 ? "" : "s"}`}
          </span>
          <label className="sort-wrap">
            Sort by
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </label>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
        <div>
          {!isLoadingProducts && !visibleProducts.length ? (
            <p className="auth-note">No products in this category yet — check back soon.</p>
          ) : null}
          <div className="grid3">
            {visibleProducts.map((product) => (
              <article key={product.id}>
                <div className="pi">
                  <Image
                    className="store-product-image"
                    src={product.imageUrl}
                    alt={`${product.name} packaging`}
                    fill
                    sizes="(max-width: 720px) 90vw, (max-width: 1100px) 45vw, 30vw"
                  />
                  <div className="cart">
                    <button
                      type="button"
                      aria-label={`Add ${product.name} to cart`}
                      disabled={Number.isFinite(product.stock) && product.stock < 1}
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
                {Number.isFinite(product.stock) && product.stock < 1 ? (
                  <p className="product-stock-out">Currently out of stock</p>
                ) : null}
                <button
                  className="btn btn-outline"
                  type="button"
                  disabled={Number.isFinite(product.stock) && product.stock < 1}
                  style={{ marginTop: "10px", height: 34, fontSize: 12, padding: "0 16px" }}
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </button>
              </article>
            ))}
          </div>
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
                  <div key={item.id} className="cart-item" style={{ flexDirection: "column", alignItems: "stretch", gap: "8px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "10px" }}>
                      <span>{item.name}</span>
                      <strong>N{formatNaira(item.price * item.quantity)}</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div className="qty">
                        <button
                          type="button"
                          aria-label={`Decrease ${item.name} quantity`}
                          onClick={() => changeQty(item.id, -1)}
                        >
                          −
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase ${item.name} quantity`}
                          onClick={() => changeQty(item.id, 1)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        className="qty-remove"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
                <div className="cart-total">Total: N{formatNaira(total)}</div>
              </>
            ) : (
              <p className="cart-empty">No items yet.</p>
            )}
          </div>

          <div className="cart-actions">
            <button className="btn l" type="button" onClick={checkout} disabled={!cart.length} style={{ width: "100%", height: 46, justifyContent: "center" }}>
              Checkout
            </button>
            <button className="btn btn-outline" type="button" onClick={clearCart} style={{ width: "100%", justifyContent: "center" }}>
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
