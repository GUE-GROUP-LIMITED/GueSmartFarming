"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { getSavedCart } from "../lib/cart";

const nav = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#feed", label: "Feed Mill" },
  { href: "/#farm", label: "Farm" },
  { href: "/#fertilizer", label: "Fertilizer" },
  { href: "/#shop", label: "Shop" },
  { href: "/#contact", label: "Contact" },
  { href: "/portal", label: "Farmer Portal" }
];

function formatNaira(amount) {
  return new Intl.NumberFormat("en-NG").format(amount);
}

export default function SiteHeaderNav() {
  const pathname = usePathname();
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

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
    setCartOpen(false);
  }, [pathname]);

  const cartCount = cartItems.length;
  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price || 0), 0);

  const groupedItems = useMemo(() => {
    const grouped = cartItems.reduce((acc, item) => {
      const existing = acc.find((entry) => entry.id === item.id);

      if (existing) {
        existing.quantity += 1;
      } else {
        acc.push({ ...item, quantity: 1 });
      }

      return acc;
    }, []);

    return grouped.slice(0, 4);
  }, [cartItems]);

  return (
    <nav className="header-nav-wrap">
      <div className="flex flex-wrap gap-2">
        {nav.map((item) => (
          <Link key={item.href} href={item.href} className="header-nav-link">
            {item.label}
          </Link>
        ))}

        <button
          type="button"
          className="header-nav-link cart-nav-link"
          onClick={() => setCartOpen((current) => !current)}
          aria-expanded={cartOpen}
          aria-controls="header-mini-cart"
        >
          <span className="cart-label">Cart</span>
          <span className="cart-count-pill" aria-label={`${cartCount} items in cart`}>
            {cartCount}
          </span>
        </button>
      </div>

      {cartOpen ? (
        <aside id="header-mini-cart" className="header-mini-cart" aria-label="Cart preview">
          <h4>Cart preview</h4>

          {groupedItems.length ? (
            <>
              <div className="mini-cart-items">
                {groupedItems.map((item) => (
                  <div key={item.id} className="mini-cart-item">
                    <span>{item.name} x {item.quantity}</span>
                    <strong>N{formatNaira((item.price || 0) * item.quantity)}</strong>
                  </div>
                ))}
              </div>
              <p className="mini-cart-total">Total: N{formatNaira(cartTotal)}</p>
            </>
          ) : (
            <p className="mini-cart-empty">No items yet.</p>
          )}

          <div className="mini-cart-actions">
            <Link href="/shop" className="btn">Open Cart</Link>
            <button type="button" className="btn btn-outline" onClick={() => setCartOpen(false)}>Close</button>
          </div>
        </aside>
      ) : null}
    </nav>
  );
}