"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X, ChevronRight, Heart, GitCompareArrows, Receipt } from "lucide-react";
import { brands } from "@/data/brands";

const LINKS = [
  { label: "Shop", href: "/" },
  { label: "Smartphones", href: "/products" },
  { label: "Deals", href: "/deals" },
];

export default function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div
        aria-hidden={!open}
        onClick={onClose}
        className={`fixed inset-0 z-[70] bg-black/30 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed top-0 right-0 z-[80] flex h-full w-full max-w-xs flex-col bg-background shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <span className="text-lg font-semibold tracking-tight">Menu</span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="rounded-full p-2 text-muted transition-colors hover:bg-surface hover:text-foreground"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-4">
          <ul className="flex flex-col">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="flex items-center justify-between rounded-xl px-3 py-3.5 text-base font-medium transition-colors hover:bg-surface"
                >
                  {link.label}
                  <ChevronRight size={16} className="text-muted" />
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-4 mb-2 px-3 text-xs font-medium uppercase tracking-wide text-muted">
            Brands
          </p>
          <ul className="flex flex-col">
            {brands.map((brand) => (
              <li key={brand.slug}>
                <Link
                  href={`/brands/${brand.slug}`}
                  onClick={onClose}
                  className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition-colors hover:bg-surface"
                >
                  {brand.name}
                  <ChevronRight size={14} className="text-muted" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-col gap-1 border-t border-border pt-4">
            <Link
              href="/wishlist"
              onClick={onClose}
              className="flex items-center gap-2.5 rounded-xl px-3 py-3 text-sm font-medium transition-colors hover:bg-surface"
            >
              <Heart size={16} /> Wishlist
            </Link>
            <Link
              href="/compare"
              onClick={onClose}
              className="flex items-center gap-2.5 rounded-xl px-3 py-3 text-sm font-medium transition-colors hover:bg-surface"
            >
              <GitCompareArrows size={16} /> Compare
            </Link>
            <Link
              href="/orders"
              onClick={onClose}
              className="flex items-center gap-2.5 rounded-xl px-3 py-3 text-sm font-medium transition-colors hover:bg-surface"
            >
              <Receipt size={16} /> Order History
            </Link>
          </div>
        </nav>
      </aside>
    </>
  );
}
