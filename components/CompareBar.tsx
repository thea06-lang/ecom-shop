"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { useCompare } from "@/hooks/useCompare";
import { getAllProducts } from "@/data/products";

export default function CompareBar() {
  const { productIds, removeFromCompare, clearCompare, maxCompare } = useCompare();
  const pathname = usePathname();

  if (productIds.length === 0 || pathname === "/compare") return null;

  const products = getAllProducts().filter((p) => productIds.includes(p.id));

  return (
    <div className="fixed bottom-4 left-1/2 z-[60] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 animate-fade-in-up">
      <div className="flex items-center gap-3 rounded-2xl border border-border bg-background/95 px-4 py-3 shadow-2xl backdrop-blur">
        <div className="flex items-center gap-2">
          {products.map((p) => (
            <div key={p.id} className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-surface">
              <Image src={p.image} alt={p.name} fill className="object-cover" sizes="44px" />
              <button
                type="button"
                aria-label={`Remove ${p.name}`}
                onClick={() => removeFromCompare(p.id)}
                className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-foreground text-background"
              >
                <X size={10} />
              </button>
            </div>
          ))}
          {Array.from({ length: Math.max(0, maxCompare - products.length) }).map((_, i) => (
            <div
              key={i}
              className="h-11 w-11 shrink-0 rounded-xl border border-dashed border-border"
            />
          ))}
        </div>
        <p className="hidden flex-1 text-xs text-muted sm:block">
          {products.length}/{maxCompare} selected
        </p>
        <button
          type="button"
          onClick={clearCompare}
          className="hidden text-xs font-medium text-muted transition-colors hover:text-foreground sm:block"
        >
          Clear
        </button>
        <Link
          href="/compare"
          className="ml-auto shrink-0 rounded-full bg-foreground px-4 py-2.5 text-xs font-medium text-background transition-opacity hover:opacity-85 sm:ml-0"
        >
          Compare
        </Link>
      </div>
    </div>
  );
}
