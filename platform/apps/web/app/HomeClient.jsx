"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { contactDetails, shopProducts, websiteSections } from "./site-data";
import { clearSavedCart, getSavedCart, saveCart } from "./lib/cart";

function formatNaira(amount) {
  return new Intl.NumberFormat("en-NG").format(amount);
}

export default function HomeClient() {
  const router = useRouter();
  const [cart, setCart] = useState([]);
  const [cartReady, setCartReady] = useState(false);

  useEffect(() => {
    setCart(getSavedCart());
    setCartReady(true);
  }, []);

  useEffect(() => {
    if (cartReady) {
      saveCart(cart);
    }
  }, [cart, cartReady]);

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

  const cartSummary = useMemo(() => {
    return cart.reduce((acc, item) => {
      const existing = acc.find((entry) => entry.id === item.id);

      if (existing) {
        existing.quantity += 1;
      } else {
        acc.push({ ...item, quantity: 1 });
      }

      return acc;
    }, []);
  }, [cart]);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="space-y-10">
      <section className="page-hero home-hero">
        <div className="page-hero__content">
          <p className="eyebrow">Home</p>
          <h2>Building the Future of Sustainable Agriculture in Nigeria</h2>
        </div>
      </section>

      <section className="site-section" id="about">
        <div className="section-heading">
          <p className="eyebrow">About us</p>
          <h2 className="section-title">Integrated agriculture, built as one system</h2>
        </div>
        <p className="section-copy max-w-4xl">
          Gue Smart Farming Limited is an integrated agro-industrial company based in Nigeria,
          focused on feed production, livestock farming, and organic fertilizer production.
          We operate a circular system where feed, animals, and fertilizer work together for
          maximum efficiency.
        </p>
      </section>

      {websiteSections.map((section) => (
        <section key={section.id} className="site-section" id={section.id}>
          <div className="section-heading">
            <h2 className="section-title">{section.title}</h2>
          </div>

          {section.image ? <img className="showcase-image" src={section.image} alt={section.imageAlt} /> : null}

          <div className="content-grid">
            {section.cards.map((card) => (
              <article key={card.title} className="feature-card">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </section>
      ))}

      <section className="site-section" id="shop">
        <div className="section-heading">
          <h2 className="section-title">Feed Shop</h2>
        </div>
        <p className="section-intro">Order directly from our website and receive confirmation instantly.</p>

        <div className="product-grid">
          {shopProducts.map((product) => (
            <article key={product.id} className="product-card">
              <div className={`label-preview ${product.previewClass}`} aria-hidden="true" />
              <h3>{product.name}</h3>
              <p className="price">N{formatNaira(product.price)}</p>
              <button className="btn" type="button" onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="site-section" id="cart">
        <div className="section-heading">
          <h2 className="section-title">Your Cart</h2>
        </div>

        <div className="cart">
          {cartSummary.length ? (
            <>
              {cartSummary.map((item) => (
                <div key={item.id} className="cart-item">
                  <span>{item.name} x {item.quantity}</span>
                  <strong>N{formatNaira(item.price * item.quantity)}</strong>
                </div>
              ))}
              <div className="cart-total">Total: N{formatNaira(total)}</div>
            </>
          ) : (
            <p>No items yet.</p>
          )}
        </div>

        <div className="cart-actions">
          <button className="btn" type="button" onClick={checkout} disabled={!cart.length}>
            Checkout
          </button>
          <button className="btn btn-outline" type="button" onClick={clearCart}>Clear Cart</button>
        </div>

        {!cart.length ? (
          <p className="mt-3 text-sm text-slate-600">
            Add products to continue to secure checkout.
          </p>
        ) : null}
      </section>

      <section className="site-section" id="contact">
        <div className="section-heading">
          <h2 className="section-title">Contact Us</h2>
        </div>
        <p>Address: {contactDetails.address}</p>
        <p>Phone: <a href={contactDetails.phoneHref}>{contactDetails.phoneLabel}</a></p>
        <p>Email: <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a></p>
        <div className="contact-actions">
          <a className="btn" href={contactDetails.whatsappHref} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
          <a className="btn btn-outline" href={contactDetails.emailHref}>Send Email</a>
          <a className="btn btn-outline" href={contactDetails.mapHref} target="_blank" rel="noreferrer">Open Map</a>
        </div>
      </section>
    </div>
  );
}
