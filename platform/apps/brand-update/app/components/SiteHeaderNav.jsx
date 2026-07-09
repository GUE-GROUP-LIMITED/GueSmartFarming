import Link from "next/link";

const nav = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#feed", label: "Feed Mill" },
  { href: "/#farm", label: "Farm" },
  { href: "/#fertilizer", label: "Fertilizer" },
  { href: "/#contact", label: "Contact" },
];

export default function SiteHeaderNav() {
  return (
    <nav className="header-nav-wrap" aria-label="Primary">
      <div className="flex flex-wrap gap-2">
        {nav.map((item) => (
          <Link key={item.href} href={item.href} className="header-nav-link">
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
