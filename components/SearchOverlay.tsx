"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X, TrendingUp } from "lucide-react";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/format";

const SUGGESTIONS = ["Apple", "Samsung", "Pixel", "Nothing", "Under $500", "OnePlus"];

export default function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setQuery("");
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.shortSpec.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query]);

  return (
    <div
      className={`fixed inset-0 z-[90] transition-opacity duration-300 ${
        open ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!open}
    >
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
      <div
        className={`absolute top-0 left-0 right-0 mx-auto w-full max-w-2xl transform bg-background px-4 pt-6 pb-4 shadow-2xl transition-all duration-300 sm:top-6 sm:rounded-3xl sm:border sm:border-border ${
          open ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
        }`}
      >
        <div className="flex items-center gap-3 rounded-full border border-border bg-surface px-4 py-3">
          <Search size={18} className="shrink-0 text-muted" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="text"
            placeholder="Search smartphones, brands, models..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="text-muted transition-colors hover:text-foreground"
            >
              <X size={16} />
            </button>
          )}
          <button
            type="button"
            aria-label="Close search"
            onClick={onClose}
            className="hidden text-xs font-medium text-muted transition-colors hover:text-foreground sm:block"
          >
            ESC
          </button>
        </div>

        <div className="mt-4 max-h-[60vh] overflow-y-auto">
          {!query && (
            <div className="px-1 py-2">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted">
                <TrendingUp size={13} /> Popular searches
              </p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setQuery(s)}
                    className="rounded-full border border-border px-3 py-1.5 text-xs text-foreground transition-colors hover:border-foreground"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {query && results.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-12 text-center">
              <Search size={28} strokeWidth={1.2} className="text-muted" />
              <p className="text-sm font-medium">No results for &ldquo;{query}&rdquo;</p>
              <p className="text-xs text-muted">Try a different brand or model name.</p>
            </div>
          )}

          {results.length > 0 && (
            <ul className="divide-y divide-border">
              {results.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/products/${p.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-4 px-1 py-3 transition-colors hover:bg-surface"
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-surface">
                      <Image src={p.image} alt={p.name} fill className="object-cover" sizes="56px" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{p.name}</p>
                      <p className="truncate text-xs text-muted">{p.brand}</p>
                    </div>
                    <span className="text-sm font-semibold">{formatPrice(p.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {results.length > 0 && (
            <Link
              href={`/products?q=${encodeURIComponent(query)}`}
              onClick={onClose}
              className="mt-2 block rounded-xl px-1 py-3 text-center text-sm font-medium text-accent transition-colors hover:bg-surface"
            >
              View all results for &ldquo;{query}&rdquo;
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
