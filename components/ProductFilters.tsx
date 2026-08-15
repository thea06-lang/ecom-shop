"use client";

import type { ReactNode } from "react";
import { brands } from "@/data/brands";
import { PRICE_RANGES, STORAGE_OPTIONS, RAM_OPTIONS } from "@/lib/filters";
import { ProductFiltersState } from "@/types/product";

function toggle(list: string[], value: string): string[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-b border-border py-5 first:pt-0 last:border-b-0">
      <p className="mb-3 text-sm font-semibold text-foreground">{title}</p>
      <div className="flex flex-col gap-2.5">{children}</div>
    </div>
  );
}

function CheckOption({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-foreground/85 transition-colors hover:text-foreground">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 shrink-0 accent-[var(--accent)]"
      />
      {label}
    </label>
  );
}

export default function ProductFilters({
  filters,
  onChange,
}: {
  filters: ProductFiltersState;
  onChange: (next: ProductFiltersState) => void;
}) {
  return (
    <div>
      <FilterGroup title="Brand">
        {brands.map((b) => (
          <CheckOption
            key={b.slug}
            label={b.name}
            checked={filters.brands.includes(b.name)}
            onChange={() => onChange({ ...filters, brands: toggle(filters.brands, b.name) })}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Price">
        {PRICE_RANGES.map((r) => (
          <CheckOption
            key={r.id}
            label={r.label}
            checked={filters.priceRanges.includes(r.id)}
            onChange={() =>
              onChange({ ...filters, priceRanges: toggle(filters.priceRanges, r.id) })
            }
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Storage">
        {STORAGE_OPTIONS.map((s) => (
          <CheckOption
            key={s}
            label={s}
            checked={filters.storage.includes(s)}
            onChange={() => onChange({ ...filters, storage: toggle(filters.storage, s) })}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="RAM">
        {RAM_OPTIONS.map((r) => (
          <CheckOption
            key={r}
            label={r === "16GB" ? "16GB+" : r}
            checked={filters.ram.includes(r)}
            onChange={() => onChange({ ...filters, ram: toggle(filters.ram, r) })}
          />
        ))}
      </FilterGroup>
    </div>
  );
}
