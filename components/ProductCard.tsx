"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, GitCompareArrows } from "lucide-react";
import { Product } from "@/types/product";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { useCompare } from "@/hooks/useCompare";
import StarRating from "@/components/StarRating";
import PriceTag from "@/components/PriceTag";

export default function ProductCard({
  product,
  className = "",
}: {
  product: Product;
  className?: string;
}) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { isComparing, toggleCompare } = useCompare();
  const wishlisted = isWishlisted(product.id);
  const comparing = isComparing(product.id);

  return (
    <div
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-background transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${className}`}
    >
      <Link href={`/products/${product.slug}`} className="relative block aspect-square overflow-hidden bg-surface">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 40vw, 90vw"
        />
        {product.originalPrice && (
          <span className="absolute top-3 left-3 rounded-full bg-foreground px-2.5 py-1 text-[11px] font-semibold text-background">
            -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
          </span>
        )}
        <button
          type="button"
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id, product.name);
          }}
          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm backdrop-blur transition-transform duration-200 hover:scale-110"
        >
          <Heart size={16} className={wishlisted ? "fill-accent text-accent" : ""} />
        </button>
        <button
          type="button"
          aria-label={comparing ? "Remove from compare" : "Add to compare"}
          onClick={(e) => {
            e.preventDefault();
            toggleCompare(product.id, product.name);
          }}
          className={`absolute top-3 right-14 flex h-9 w-9 items-center justify-center rounded-full shadow-sm backdrop-blur transition-transform duration-200 hover:scale-110 ${
            comparing ? "bg-accent text-accent-foreground" : "bg-background/90 text-foreground"
          }`}
        >
          <GitCompareArrows size={15} />
        </button>
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted">{product.brand}</p>
        <Link href={`/products/${product.slug}`} className="line-clamp-1 text-sm font-semibold text-foreground">
          {product.name}
        </Link>
        <p className="line-clamp-1 text-xs text-muted">{product.shortSpec}</p>
        <StarRating rating={product.rating} reviews={product.reviews} />
        <div className="flex flex-wrap gap-1 pt-0.5">
          {product.storage.map((s) => (
            <span key={s} className="rounded-md border border-border px-1.5 py-0.5 text-[10px] text-muted">
              {s}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <PriceTag price={product.price} originalPrice={product.originalPrice} />
        </div>
        <div className="flex gap-2 pt-1">
          <Link
            href={`/products/${product.slug}`}
            className="flex-1 rounded-full border border-border py-2.5 text-center text-xs font-medium transition-colors hover:border-foreground"
          >
            View Product
          </Link>
          <button
            type="button"
            aria-label="Add to cart"
            onClick={() =>
              addToCart(product, {
                color: product.colors[0],
                storage: product.storage[0],
                ram: product.ram[0],
              })
            }
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            <ShoppingBag size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
