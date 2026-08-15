"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useWishlist } from "@/hooks/useWishlist";
import { getAllProducts } from "@/data/products";
import ProductGrid from "@/components/ProductGrid";

export default function WishlistPage() {
  const { productIds, clearWishlist } = useWishlist();
  const products = getAllProducts().filter((p) => productIds.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Your Wishlist</h1>
          <p className="mt-2 text-sm text-muted">{products.length} saved smartphones</p>
        </div>
        {products.length > 0 && (
          <button
            type="button"
            onClick={clearWishlist}
            className="text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            Clear all
          </button>
        )}
      </div>

      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-border py-24 text-center">
          <Heart size={36} strokeWidth={1.2} className="text-muted" />
          <p className="font-medium text-foreground">Your wishlist is empty</p>
          <p className="max-w-xs text-sm text-muted">
            Tap the heart icon on any smartphone to save it here.
          </p>
          <Link
            href="/products"
            className="mt-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
          >
            Browse Smartphones
          </Link>
        </div>
      ) : (
        <ProductGrid products={products} />
      )}
    </div>
  );
}
