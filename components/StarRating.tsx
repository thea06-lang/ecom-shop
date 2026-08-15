import { Star } from "lucide-react";

export default function StarRating({
  rating,
  reviews,
  size = 14,
}: {
  rating: number;
  reviews?: number;
  size?: number;
}) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i + 1 <= Math.round(rating);
          return (
            <Star
              key={i}
              size={size}
              className={filled ? "fill-foreground text-foreground" : "fill-none text-border"}
              strokeWidth={1.5}
            />
          );
        })}
      </div>
      <span className="text-xs text-muted">
        {rating.toFixed(1)}
        {typeof reviews === "number" && ` (${reviews.toLocaleString()})`}
      </span>
    </div>
  );
}
