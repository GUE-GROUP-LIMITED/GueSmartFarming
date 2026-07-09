"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSavedCart } from "../lib/cart";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/feed", label: "Feed Mill" },
  { href: "/farm", label: "Farm" },
  { href: "/fertilizer", label: "Fertilizer" },
  { href: "/shop", label: "Shop" },
  { href: "/contact", label: "Contact" },
  { href: "/portal", label: "Farmer Portal" }
];

export default function SiteHeaderNav() {
  const [cartItems, setCartItems] = useState([]);

  function refreshCart() {
    setCartItems(getSavedCart());
  }

  useEffect(() => {
    refreshCart();

    function onStorage(event) {
      if (!event.key || event.key === "gue-smart-farming-cart") {
        refreshCart();
      }
    }

    function onCartUpdated() {
      refreshCart();
    }

    window.addEventListener("storage", onStorage);
    window.addEventListener("gue-cart-updated", onCartUpdated);

    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("gue-cart-updated", onCartUpdated);
    };
  }, []);

  const cartCount = cartItems.length;

  return (
    <nav className="mock-nav" aria-label="Primary">
      <Link href="/" className="mock-nav-brand" aria-label="Gue Smart Farming home">
        <img className="mock-nav-logo" src="/logo.png" alt="Gue Smart Farming logo" />
        <span className="mock-nav-brand-text">
          <span className="mock-nav-name">GUE <em>Smart Farming</em></span>
          <span className="mock-nav-sub">Crop Production · Livestock</span>
        </span>
      </Link>

      <ul className="mock-nav-links">
        {nav.map((item) => (
          <li key={item.href}>
            <Link href={item.href}>{item.label}</Link>
          </li>
        ))}
      </ul>

      <div className="mock-nav-cta-wrap">
        <Link href="/contact" className="mock-nav-cta">Get in Touch</Link>
        <Link href="/shop" className="mock-nav-cart" aria-label={`${cartCount} items in cart`}>
          Cart {cartCount}
        </Link>
      </div>
    </nav>
  );
}