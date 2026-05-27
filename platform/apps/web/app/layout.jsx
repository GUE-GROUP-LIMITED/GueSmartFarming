import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Gue Smart Farming Platform",
  description: "Integrated farming production, sales, ERP, logistics and analytics platform."
};

const nav = [
  { href: "/", label: "Website" },
  { href: "/shop", label: "E-Commerce" },
  { href: "/portal", label: "Farmer Portal" },
  { href: "/erp", label: "ERP" },
  { href: "/dashboard", label: "Dashboard" }
];

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="bg-gue-deep text-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-emerald-100">Gue Group Limited</p>
              <h1 className="text-2xl font-bold">Gue Smart Farming Platform</h1>
            </div>
            <nav className="flex flex-wrap gap-2">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md bg-white/10 px-3 py-2 text-sm hover:bg-white/20"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
