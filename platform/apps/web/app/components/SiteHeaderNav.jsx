"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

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

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const cartCount = cartItems.length;

  return (
    <nav className="mock-nav" aria-label="Primary">
      <Link href="/" className="mock-nav-brand" aria-label="Gue Smart Farming home" onClick={() => setMenuOpen(false)}>
        <img className="mock-nav-logo" src="/gue-logo.png" alt="Gue Smart Farming logo" />
        <span className="mock-nav-brand-text">
          <span className="mock-nav-name">GUE <em>SMART FARMING</em></span>
          <span className="mock-nav-sub">Crop Production · Livestock</span>
        </span>
      </Link>

      <ul id="farm-navigation" className={`mock-nav-links${menuOpen ? " mock-nav-links--open" : ""}`}>
        {nav.map((item) => (
          <li key={item.href}>
            <Link href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</Link>
          </li>
        ))}
      </ul>

      <div className="mock-nav-cta-wrap">
        <Link href="/contact" className="mock-nav-cta" onClick={() => setMenuOpen(false)}>Get in Touch</Link>
        <Link href="/shop" className="mock-nav-cart" aria-label={`${cartCount} items in cart`} onClick={() => setMenuOpen(false)}>
          Cart {cartCount}
        </Link>
        <button
          type="button"
          className="mock-nav-toggle"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="farm-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
}