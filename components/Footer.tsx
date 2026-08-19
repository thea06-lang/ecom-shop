import Link from "next/link";
import { Camera, MessageCircle, Rss, Globe } from "lucide-react";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { label: "Smartphones", href: "/products" },
      { label: "New Releases", href: "/products?sort=newest" },
      { label: "Deals", href: "/deals" },
      { label: "Best Sellers", href: "/products?sort=rating" },
    ],
  },
  {
    title: "Brands",
    links: [
      { label: "Apple", href: "/brands/apple" },
      { label: "Samsung", href: "/brands/samsung" },
      { label: "Google", href: "/brands/google" },
      { label: "Xiaomi", href: "/brands/xiaomi" },
      { label: "OnePlus", href: "/brands/oneplus" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Order History", href: "/orders" },
      { label: "Contact", href: "#" },
      { label: "Shipping", href: "#" },
      { label: "Returns", href: "#" },
      { label: "Warranty", href: "#" },
      { label: "FAQ", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-5">
          <div className="col-span-2 sm:col-span-3 md:col-span-1">
            <Link href="/" className="text-lg font-semibold tracking-tight">
              Nexora<span className="text-accent">.</span>
            </Link>
            <p className="mt-3 max-w-[220px] text-sm text-muted">
              Premium smartphones, thoughtfully curated. Browse, compare, and shop with confidence.
            </p>
            <div className="mt-5 flex items-center gap-3 text-muted">
              <a href="#" aria-label="Instagram" className="transition-colors hover:text-foreground">
                <Camera size={17} />
              </a>
              <a href="#" aria-label="Twitter" className="transition-colors hover:text-foreground">
                <MessageCircle size={17} />
              </a>
              <a href="#" aria-label="YouTube" className="transition-colors hover:text-foreground">
                <Rss size={17} />
              </a>
              <a href="#" aria-label="Facebook" className="transition-colors hover:text-foreground">
                <Globe size={17} />
              </a>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-semibold text-foreground">{col.title}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-muted transition-colors hover:text-foreground">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Nexora. All rights reserved.</p>
          <p>Built with Next.js &middot; A concept smartphone store.</p>
        </div>
      </div>
    </footer>
  );
}
