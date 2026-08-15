import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";
import { formatPrice, discountPercent } from "@/lib/format";

export default function DealCard({ product }: { product: Product }) {
  const discount = discountPercent(product.price, product.originalPrice);

  return (
    <div className="group flex items-center gap-4 rounded-3xl border border-border bg-background p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:gap-5 sm:p-5">
      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-surface sm:h-28 sm:w-28">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="112px"
        />
        {discount > 0 && (
          <span className="absolute top-2 left-2 rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-accent-foreground">
            -{discount}%
          </span>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted">{product.brand}</p>
        <p className="truncate text-sm font-semibold">{product.name}</p>
        <div className="flex items-center gap-2">
          <span className="text-base font-semibold">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-xs text-muted line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>
        <Link
          href={`/products/${product.slug}`}
          className="mt-1 inline-flex w-fit items-center rounded-full border border-border px-3.5 py-1.5 text-xs font-medium transition-colors hover:border-foreground"
        >
          Shop Now
        </Link>
      </div>
    </div>
  );
}
