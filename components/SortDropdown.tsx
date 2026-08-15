"use client";

import { SORT_OPTIONS } from "@/lib/filters";
import { SortOption } from "@/types/product";

export default function SortDropdown({
  value,
  onChange,
}: {
  value: SortOption;
  onChange: (value: SortOption) => void;
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        aria-label="Sort products"
        className="cursor-pointer appearance-none rounded-full border border-border bg-background py-2.5 pl-4 pr-9 text-sm font-medium text-foreground outline-none transition-colors hover:border-foreground"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            Sort: {opt.label}
          </option>
        ))}
      </select>
      <svg
        className="pointer-events-none absolute top-1/2 right-3.5 h-3 w-3 -translate-y-1/2 text-muted"
        viewBox="0 0 12 12"
        fill="none"
      >
        <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
