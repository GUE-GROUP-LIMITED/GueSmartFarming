"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getSavedCart } from "../lib/cart";
import { IconArrow, IconCart, IconMenu, IconSearch, IconUser } from "./GueIcons";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/feed", label: "Feed Mill" },
  { href: "/farm", label: "Farm" },
  { href: "/fertilizer", label: "Fertilizer" },
  { href: "/shop", label: "Products" },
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
    <nav className="wrap nav" aria-label="Primary">
      <Link href="/" className="logo" aria-label="Gue Smart Farming home" onClick={() => setMenuOpen(false)}>
        <img src="/gue-logo.png" alt="" />
        GUE <em>SMART FARMING</em>
      </Link>

      <ul id="farm-navigation" className={`links${menuOpen ? " on" : ""}`}>
        {nav.map((item) => (
          <li key={item.href}>
            <Link href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </Link>
          </li>
        ))}
        <li className="mobile-only">
          <Link href="/account" onClick={() => setMenuOpen(false)}>
            Sign In / Sign Up
          </Link>
        </li>
      </ul>

      <div className="tools">
        <Link href="/shop" className="ib" aria-label="Search products">
          <IconSearch />
        </Link>
        <Link href="/account" className="ib" aria-label="Sign in or create account">
          <IconUser />
        </Link>
        <Link href="/shop" className="ib" aria-label={`${cartCount} items in cart`}>
          <IconCart />
          <span className={`cnt${cartCount ? " on" : ""}`}>{cartCount}</span>
        </Link>
        <Link href="/shop" className="btn d">
          Shop Now <b><IconArrow /></b>
        </Link>
        <button
          type="button"
          className="ib menu"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="farm-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <IconMenu />
        </button>
      </div>
    </nav>
  );
}
