"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { getSavedCart } from "../lib/cart";
import { getClientSession } from "../lib/session";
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
  const [isAdmin, setIsAdmin] = useState(false);

  function refreshCart() {
    setCartItems(getSavedCart());
  }

  useEffect(() => {
    refreshCart();
    getClientSession().then((session) => setIsAdmin(session?.role === "admin"));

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
    <nav className="wrap nav" aria-label="Primary">
      <Link href="/" className="logo" aria-label="Gue Smart Farming home">
        <Image src="/logo-optimized.png" alt="Gue Smart Farming logo" width={38} height={48} priority />
        GUE <em>Smart Farming</em>
      </Link>

      <ul className={`links${menuOpen ? " on" : ""}`}>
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
        {isAdmin ? <Link href="/admin" className="admin-nav-link">Admin</Link> : null}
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
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <IconMenu />
        </button>
      </div>
    </nav>
  );
}
