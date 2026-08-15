import { formatPrice, discountPercent } from "@/lib/format";

export default function PriceTag({
  price,
  originalPrice,
  size = "md",
}: {
  price: number;
  originalPrice?: number;
  size?: "sm" | "md" | "lg";
}) {
  const discount = discountPercent(price, originalPrice);
  const priceClass =
    size === "lg" ? "text-2xl" : size === "sm" ? "text-sm" : "text-base";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className={`font-semibold text-foreground ${priceClass}`}>
        {formatPrice(price)}
      </span>
      {discount > 0 && originalPrice && (
        <>
          <span className="text-sm text-muted line-through">
            {formatPrice(originalPrice)}
          </span>
          <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
            -{discount}%
          </span>
        </>
      )}
    </div>
  );
}
