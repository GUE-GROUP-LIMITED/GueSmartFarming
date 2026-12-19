"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { contactDetails, shopProducts } from "./site-data";
import { getSavedCart, saveCart } from "./lib/cart";
import { loadProducts, normalizeProduct } from "./lib/products";
import {
  IconArrow,
  IconArrowLeft,
  IconBook,
  IconCart,
  IconChat,
  IconHeart,
  IconLeafBig,
  IconMail,
  IconPhone,
  IconPin,
  IconSparkle
} from "./components/GueIcons";

const features = [
  {
    icon: IconLeafBig,
    title: "Integrated Farm System",
    text: "Poultry, fish, and piggery managed under one roof.",
    href: "/farm"
  },
  {
    icon: IconBook,
    title: "Quality Feed Mill",
    text: "Starter, grower, fish, and pig feeds made on-site.",
    href: "/feed"
  },
  {
    icon: IconSparkle,
    title: "Organic Fertilizer",
    text: "Manure recycling and compost for healthier harvests.",
    href: "/fertilizer"
  },
  {
    icon: IconHeart,
    title: "Local & Trusted",
    text: "A registered Gue Group company serving Nigeria.",
    href: "/about"
  }
];

const trustFacts = [
  [
    "GUE Smart Farming Ltd is a registered Nigerian agribusiness incorporated under CAMA 2020, running integrated crop, livestock, aquaculture, feed, and fertilizer operations.",
    "Company Registry",
    "RC 9478818"
  ],
  [
    "A subsidiary of Gue Group Limited, operating alongside Gue Cyber, Gue Realty, and the wider GUE family of companies.",
    "Gue Group",
    "RC 7501599"
  ],
  [
    "Headquartered in Wannune, Benue State, supplying quality farm products and services to growers across Nigeria.",
    "Our Location",
    "Benue, Nigeria"
  ],
  [
    "From feed formulation and batch production to livestock rearing and organic fertilizer — every step is managed on-site for dependable quality.",
    "What We Do",
    "Farm to Table"
  ]
];

function formatNaira(amount) {
  return new Intl.NumberFormat("en-NG").format(amount);
}

export default function HomeClient() {
  const [factIndex, setFactIndex] = useState(0);
  const [products, setProducts] = useState(shopProducts.map(normalizeProduct));
  const fact = trustFacts[factIndex];

  useEffect(() => {
    let active = true;
    loadProducts()
      .then((items) => {
        if (active) setProducts(items);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  function addToCart(product) {
    const cart = getSavedCart();
    saveCart([...cart, { id: product.id, name: product.name, price: product.price }]);
  }

  return (
    <div className="wrap">
      <section className="hero">
        <div className="left">
          <div className="top">
            <span className="tag">A Gue Group Company · RC 9478818</span>
            <h1>
              Smart Farming for
              <br />
              Nigeria&apos;s Future.
            </h1>
            <Link className="btn l" href="/shop">
              Shop Now <b><IconArrow /></b>
            </Link>
          </div>
          <div className="row">
            <div className="ph photo field">
              <div className="pin">
                <i>●</i>
                <span>
                  Wannune Farm
                  <br />
                  Benue State, Nigeria
                </span>
              </div>
            </div>
            <div className="ph photo">
              <Image
                className="home-photo-image"
                src="/labels-optimized.jpg"
                alt="Feed and fertilizer products made by Gue Smart Farming"
                fill
                sizes="(max-width: 760px) 90vw, 38vw"
              />
              <div className="chip t">
                <span className="av">
                  <i />
                  <i />
                  <i />
                </span>
                Farm Fresh Feed &amp; Fertilizer
              </div>
              <div className="chip b">100% farm-made products</div>
            </div>
          </div>
        </div>
        <div className="ph man photo">
          <Image
            className="home-photo-image"
            src="/bags-optimized.jpg"
            alt="Gue Smart Farming feed and fertilizer packaging range"
            fill
            priority
            sizes="(max-width: 760px) 100vw, 35vw"
          />
          <span className="lab">Our Products</span>
        </div>
      </section>

      <section className="about" id="about">
        <span className="tag">About Us</span>
        <p className="lead">
          At{" "}
          <span className="logo">
            <Image src="/logo-optimized.png" alt="" width={28} height={35} />
            GUE <em>Smart Farming</em>
          </span>
          , we are a <span className="hl">registered Nigerian agribusiness</span> (RC 9478818)
          and a <span className="hl">subsidiary of Gue Group Limited</span>. From our farm in{" "}
          <span className="hl">Wannune, Benue State</span>, we combine crop production,
          livestock, aquaculture, feed milling, and organic fertilizer into one{" "}
          <span className="hl">integrated farming system</span>.
        </p>
        <p className="sm">
          We are dedicated to dependable farm products — quality feed, organic fertilizer, and
          well-managed livestock — supporting growers, farmers, and food producers across Nigeria.
        </p>
        <Link className="btn l" href="/about">
          Learn More <b><IconArrow /></b>
        </Link>
        <i className="fl a" />
        <i className="fl b" />
        <i className="fl c" />
        <i className="fl d" />
      </section>

      <section className="sec" id="products">
        <span className="tag">Products</span>
        <h2>Our Farm Products</h2>
        <div className="grid3">
          {products.map((product) => (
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
              {Number.isFinite(product.stock) && product.stock < 1 ? <p className="product-stock-out">Currently out of stock</p> : null}
            </article>
          ))}
          <article>
            <div className="pi custom">
              <IconLeafBig />
              <strong>Custom Orders</strong>
              <span>Tailored feed blends &amp; bulk fertilizer quotes</span>
              <Link className="btn l" href="/contact">
                Contact Us <b><IconArrow /></b>
              </Link>
            </div>
            <div className="pr">
              <span>Custom Orders</span>
              <span>On request</span>
            </div>
            <p>Talk to our team for bespoke rations, bulk supply, and farm partnerships.</p>
          </article>
        </div>
      </section>

      <section className="why" id="why">
        <span className="tag">Why Choose Us!</span>
        <h2 style={{ fontSize: "clamp(28px,4vw,46px)", marginTop: 10 }}>
          Why Choose Gue Smart Farming?
        </h2>
        <div className="wg">
          <div className="land">
            <Image
              className="home-photo-image"
              src="/bags-optimized.jpg"
              alt="Farm products and packaged feed"
              fill
              sizes="(max-width: 900px) 100vw, 45vw"
            />
            <div className="join">
              <span className="av">
                <i />
                <i />
                <i />
              </span>
              Growing with our farm community
              <b>GUE</b>
            </div>
          </div>
          <div className="feats">
            {features.map((feature) => (
              <div className="fc" key={feature.title}>
                <span className="ic">
                  <feature.icon />
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
                <Link className="go" href={feature.href} aria-label={`More about ${feature.title}`}>
                  <IconArrow />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="test" id="testimonial">
        <div className="tl">
          <span className="tag">Trusted &amp; Registered</span>
          <h2>
            A Registered
            <br />
            Nigerian Agribusiness
          </h2>
          <blockquote>{fact[0]}</blockquote>
          <cite>
            {fact[1]} | <span>{fact[2]}</span>
          </cite>
        </div>
        <div className="tp">
          <Image
            className="home-photo-image"
            src="/labels-optimized.jpg"
            alt="Gue Smart Farming product labels"
            fill
            sizes="(max-width: 900px) 100vw, 45vw"
          />
          <div className="ctl">
            <button
              type="button"
              aria-label="Next"
              onClick={() => setFactIndex((i) => (i + 1) % trustFacts.length)}
            >
              <IconArrow />
            </button>
            <button
              type="button"
              className="p"
              aria-label="Previous"
              onClick={() => setFactIndex((i) => (i + trustFacts.length - 1) % trustFacts.length)}
            >
              <IconArrowLeft />
            </button>
            <span>
              {factIndex + 1}/{trustFacts.length}
            </span>
          </div>
        </div>
      </section>

      <section className="contact">
        <div className="gt">
          <Link className="logo" href="/">
            <Image src="/logo-optimized.png" alt="Gue Smart Farming logo" width={38} height={48} />
            GUE <em>Smart Farming</em>
          </Link>
          <h2>Get in Touch</h2>
          <p>
            Contact us to discuss feed orders, fertilizer supply, or farm partnerships — our team
            responds with practical answers.
          </p>
          <Link className="btn l" href="/shop">
            Shop Now <b><IconArrow /></b>
          </Link>
        </div>
        <div className="fr">
          <div className="cols" style={{ alignItems: "center" }}>
            <div>
              <h4>Reach Us Directly</h4>
              <ul>
                <li><IconPhone />{contactDetails.phoneLabel}</li>
                <li><IconMail />{contactDetails.email}</li>
                <li><IconPin />{contactDetails.address}</li>
                <li>Mon – Sat · 8:00am – 6:00pm</li>
              </ul>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "14px" }}>
              <div className="soc" style={{ marginTop: 0 }}>
                <i className="bl l" />
                <i className="bl r" />
                <a href={contactDetails.whatsappHref} target="_blank" rel="noreferrer" aria-label="WhatsApp">
                  <IconChat />
                </a>
                <a href={contactDetails.emailHref} aria-label="Email">
                  <IconMail />
                </a>
                <a href={contactDetails.phoneHref} aria-label="Phone">
                  <IconPhone />
                </a>
                <a href={contactDetails.mapHref} target="_blank" rel="noreferrer" aria-label="Open map">
                  <IconPin />
                </a>
              </div>
              <p style={{ margin: 0, fontSize: "12.5px", color: "var(--muted)", textAlign: "right" }}>
                We typically reply within a few hours during working days.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
