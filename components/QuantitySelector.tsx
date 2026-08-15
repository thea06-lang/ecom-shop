"use client";

import { Minus, Plus } from "lucide-react";

export default function QuantitySelector({
  quantity,
  onChange,
  min = 1,
  max = 10,
}: {
  quantity: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <div className="inline-flex items-center rounded-full border border-border">
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(min, quantity - 1))}
        disabled={quantity <= min}
        className="flex h-11 w-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-surface disabled:opacity-30 disabled:hover:bg-transparent"
      >
        <Minus size={16} />
      </button>
      <span className="w-8 text-center text-sm font-medium tabular-nums">{quantity}</span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(Math.min(max, quantity + 1))}
        disabled={quantity >= max}
        className="flex h-11 w-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-surface disabled:opacity-30 disabled:hover:bg-transparent"
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
