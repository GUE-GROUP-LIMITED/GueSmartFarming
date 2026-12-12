"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HEADINGS =
  ".top h1, .sec h1, .sec h2, .tl h2, .gt h2, .brand-page-title, .page-hero__content h2, .shop-intro h2";

const REVEAL_BLOCKS =
  ".about, .why, .test, .contact, .cols, .soc, .access-card, .cart-panel, .support-panel, .shop-perks, .brand-fertilizer-hero, .page-hero";

function splitWords(el) {
  const words = [];

  function walk(node) {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();

        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part.trim()) {
            frag.appendChild(document.createTextNode(part));
            return;
          }

          const wrap = document.createElement("span");
          wrap.className = "gw";

          const inner = document.createElement("span");
          inner.className = "gwi";
          inner.textContent = part;

          wrap.appendChild(inner);
          frag.appendChild(wrap);
          words.push(inner);
        });

        node.replaceChild(frag, child);
        return;
      }

      if (child.nodeType !== Node.ELEMENT_NODE) return;
      if (["BR", "IMG", "SVG", "A", "IFRAME"].includes(child.tagName)) return;

      walk(child);
    });
  }

  walk(el);
  return words;
}

export default function GsapMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      // ── Word-by-word headline reveals ──
      gsap.utils.toArray(HEADINGS).forEach((el) => {
        const words = splitWords(el);
        if (!words.length) return;

        const isHero = Boolean(el.closest(".hero"));

        gsap.set(words, { yPercent: 115 });
        gsap.to(words, {
          yPercent: 0,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.035,
          delay: isHero ? 0.55 : 0,
          scrollTrigger: isHero
            ? undefined
            : { trigger: el, start: "top 86%", once: true }
        });
      });

      // ── Hero entrance (home page) ──
      gsap.from(".hero .top > *:not(h1)", {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.55,
        ease: "power3.out",
        clearProps: "transform,opacity"
      });

      gsap.from(".hero .row .ph", {
        y: 44,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        delay: 0.7,
        ease: "power3.out",
        clearProps: "transform,opacity"
      });

      gsap.from(".hero > .man", {
        y: 60,
        opacity: 0,
        duration: 1,
        delay: 0.85,
        ease: "power3.out",
        clearProps: "transform,opacity"
      });

      // ── Scroll-triggered block reveals ──
      gsap.utils.toArray(REVEAL_BLOCKS).forEach((el) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          clearProps: "transform,opacity"
        });
      });

      // ── Staggered card grids ──
      ScrollTrigger.batch(".grid3 > article, .feats > article, .shop-perk", {
        start: "top 86%",
        once: true,
        onEnter: (batch) =>
          gsap.from(batch, {
            y: 36,
            opacity: 0,
            duration: 0.7,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform,opacity"
          })
      });

      // ── Social squares ──
      gsap.utils.toArray(".soc").forEach((soc) => {
        gsap.from(soc.querySelectorAll("a"), {
          y: 18,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: { trigger: soc, start: "top 92%", once: true },
          clearProps: "transform,opacity"
        });
      });

      // ── Subtle image zoom on scroll ──
      gsap.utils.toArray(".label-preview").forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1.06 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 95%", end: "top 55%", scrub: 0.6 }
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}
