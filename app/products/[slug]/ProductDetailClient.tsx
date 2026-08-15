"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, GitCompareArrows, Check } from "lucide-react";
import { Product } from "@/types/product";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { useCompare } from "@/hooks/useCompare";
import ProductGallery from "@/components/ProductGallery";
import StarRating from "@/components/StarRating";
import PriceTag from "@/components/PriceTag";
import QuantitySelector from "@/components/QuantitySelector";
import SpecTable from "@/components/SpecTable";
import ProductGrid from "@/components/ProductGrid";

const COLOR_SWATCHES: Record<string, string> = {
  black: "#1c1c1e",
  white: "#f2f1ee",
  blue: "#43597a",
  green: "#3e5f4c",
  orange: "#c1794a",
  pink: "#c98fae",
  purple: "#6f5a96",
  violet: "#6f5a96",
  silver: "#9a9a9d",
  gray: "#9a9a9d",
  grey: "#9a9a9d",
};

function swatchColor(name: string): string {
  const key = Object.keys(COLOR_SWATCHES).find((k) => name.toLowerCase().includes(k));
  return key ? COLOR_SWATCHES[key] : "#8a8a8f";
}

export default function ProductDetailClient({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const [color, setColor] = useState(product.colors[0]);
  const [storage, setStorage] = useState(product.storage[0]);
  const [ram, setRam] = useState(product.ram[0]);
  const [quantity, setQuantity] = useState(1);
  const router = useRouter();

  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { isComparing, toggleCompare } = useCompare();
  const wishlisted = isWishlisted(product.id);
  const comparing = isComparing(product.id);

  const handleAddToCart = () => addToCart(product, { color, storage, ram, quantity });

  const handleBuyNow = () => {
    addToCart(product, { color, storage, ram, quantity });
    router.push("/cart");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={product.images} name={product.name} />

        <div className="flex flex-col gap-5">
          <div>
            <p className="text-sm font-medium uppercase tracking-wide text-muted">{product.brand}</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">{product.name}</h1>
          </div>

          <StarRating rating={product.rating} reviews={product.reviews} size={16} />

          <PriceTag price={product.price} originalPrice={product.originalPrice} size="lg" />

          <p className="leading-relaxed text-muted">{product.description}</p>

          <div className="flex flex-col gap-5 border-t border-border pt-5">
            <div>
              <p className="mb-2.5 text-sm font-medium">
                Color <span className="text-muted">— {color}</span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-label={c}
                    onClick={() => setColor(c)}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition-all duration-200 ${
                      color === c ? "border-foreground scale-110" : "border-transparent"
                    }`}
                  >
                    <span
                      className="h-7 w-7 rounded-full border border-border/60"
                      style={{ backgroundColor: swatchColor(c) }}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2.5 text-sm font-medium">Storage</p>
              <div className="flex flex-wrap gap-2">
                {product.storage.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStorage(s)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                      storage === s
                        ? "border-foreground bg-foreground text-background"
                        : "border-border text-foreground hover:border-foreground"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {product.ram.length > 1 && (
              <div>
                <p className="mb-2.5 text-sm font-medium">RAM</p>
                <div className="flex flex-wrap gap-2">
                  {product.ram.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRam(r)}
                      className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                        ram === r
                          ? "border-foreground bg-foreground text-background"
                          : "border-border text-foreground hover:border-foreground"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <p className="mb-2.5 text-sm font-medium">Quantity</p>
              <QuantitySelector quantity={quantity} onChange={setQuantity} />
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <button
              type="button"
              onClick={handleBuyNow}
              className="flex-1 rounded-full bg-foreground py-3.5 text-sm font-medium text-background transition-transform duration-200 hover:scale-[1.02] active:scale-95"
            >
              Buy Now
            </button>
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 rounded-full border border-border py-3.5 text-sm font-medium text-foreground transition-colors hover:border-foreground"
            >
              Add to Cart
            </button>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                onClick={() => toggleWishlist(product.id, product.name)}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border transition-colors hover:border-foreground"
              >
                <Heart size={18} className={wishlisted ? "fill-accent text-accent" : ""} />
              </button>
              <button
                type="button"
                aria-label={comparing ? "Remove from compare" : "Add to compare"}
                onClick={() => toggleCompare(product.id, product.name)}
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  comparing ? "border-accent bg-accent/10 text-accent" : "border-border hover:border-foreground"
                }`}
              >
                {comparing ? <Check size={18} /> : <GitCompareArrows size={18} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="mb-5 text-xl font-semibold tracking-tight">Specifications</h2>
        <SpecTable product={product} />
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="mb-5 text-xl font-semibold tracking-tight">You may also like</h2>
          <ProductGrid products={related} />
        </div>
      )}
    </div>
  );
}
