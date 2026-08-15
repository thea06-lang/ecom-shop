"use client";

import Link from "next/link";
import { GitCompareArrows } from "lucide-react";
import { useCompare } from "@/hooks/useCompare";
import { getAllProducts } from "@/data/products";
import ComparisonTable from "@/components/ComparisonTable";

export default function ComparePage() {
  const { productIds, clearCompare, maxCompare } = useCompare();
  const products = getAllProducts().filter((p) => productIds.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Compare Smartphones</h1>
          <p className="mt-2 text-sm text-muted">
            Select up to {maxCompare} smartphones from any product page to compare specs side-by-side.
          </p>
        </div>
        {products.length > 0 && (
          <button
            type="button"
            onClick={clearCompare}
            className="rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-foreground"
          >
            Clear all
          </button>
        )}
      </div>

      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-border py-24 text-center">
          <GitCompareArrows size={36} strokeWidth={1.2} className="text-muted" />
          <p className="font-medium text-foreground">No smartphones selected</p>
          <p className="max-w-xs text-sm text-muted">
            Tap the compare icon on any product card to add it here.
          </p>
          <Link
            href="/products"
            className="mt-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
          >
            Browse Smartphones
          </Link>
        </div>
      ) : (
        <>
          <ComparisonTable products={products} />
          {products.length < maxCompare && (
            <p className="mt-6 text-sm text-muted">
              You can add {maxCompare - products.length} more.{" "}
              <Link href="/products" className="font-medium text-accent hover:underline">
                Browse smartphones
              </Link>
            </p>
          )}
        </>
      )}
    </div>
  );
}
