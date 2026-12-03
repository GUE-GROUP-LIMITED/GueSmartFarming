"use client";

import Link from "next/link";
import { useState } from "react";
import { contactDetails, shopProducts } from "./site-data";
import { getSavedCart, saveCart } from "./lib/cart";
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

const productDescriptions = {
  starter: "High-protein starter feed for strong, healthy chick growth.",
  grower: "Balanced nutrition for steady weight gain and flock health.",
  fish: "Floating feed formulated for catfish and tilapia farming.",
  pig: "High-protein feed supporting healthy pig growth.",
  fertilizer: "Organic manure that nourishes soil and strengthens crops."
};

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
  const fact = trustFacts[factIndex];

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
            <div
              className="ph photo"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80')"
              }}
            >
              <div className="pin">
                <i>●</i>
                <span>
                  Wannune Farm
                  <br />
                  Benue State, Nigeria
                </span>
              </div>
            </div>
            <div
              className="ph photo"
              style={{ backgroundImage: "url('/labels.png')" }}
            >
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
        <div
          className="ph man photo"
          style={{ backgroundImage: "url('/bags.png')" }}
        >
          <span className="lab">Our Products</span>
        </div>
      </section>

      <section className="about" id="about">
        <span className="tag">About Us</span>
        <p className="lead">
          At{" "}
          <span className="logo">
            <img src="/logo.png" alt="" />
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
          {shopProducts.map((product) => (
            <article key={product.id}>
              <div className="pi">
                <div className={`label-preview ${product.previewClass}`} aria-hidden="true" />
                <div className="cart">
                  <button
                    type="button"
                    aria-label={`Add ${product.name} to cart`}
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
              <p>{productDescriptions[product.id] || "Quality farm product from Gue Smart Farming."}</p>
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
          <div
            className="land"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=80')",
              backgroundSize: "cover",
              backgroundPosition: "center"
            }}
          >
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
        <div
          className="tp"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        >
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
            <img src="/logo.png" alt="Gue Smart Farming logo" />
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
          <div className="cols">
            <div>
              <h4>Quick Link</h4>
              <ul>
                <li><Link href="/">Home</Link></li>
                <li><a href="#about">About us</a></li>
                <li><a href="#products">Products</a></li>
                <li><a href="#why">Why Choose us</a></li>
                <li><a href="#testimonial">Trusted &amp; Registered</a></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul>
                <li><IconPhone />{contactDetails.phoneLabel}</li>
                <li><IconMail />{contactDetails.email}</li>
                <li><IconPin />{contactDetails.address}</li>
              </ul>
            </div>
            <div>
              <h4>Resource</h4>
              <ul>
                <li><Link href="/privacy">Privacy &amp; Policy</Link></li>
                <li><Link href="/terms">Terms &amp; Condition</Link></li>
                <li><Link href="/portal">Farmer Portal</Link></li>
              </ul>
            </div>
          </div>
          <div className="soc">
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
            <div className="cp">
              ©Copyright GUE Smart Farming Ltd. All rights reserved. {new Date().getFullYear()} · RC
              9478818 · Subsidiary of Gue Group Limited
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
