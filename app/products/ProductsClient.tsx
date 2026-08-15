"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, Search, X } from "lucide-react";
import { getAllProducts } from "@/data/products";
import ProductGrid from "@/components/ProductGrid";
import ProductFilters from "@/components/ProductFilters";
import FilterDrawer from "@/components/FilterDrawer";
import SortDropdown from "@/components/SortDropdown";
import { EMPTY_FILTERS, countActiveFilters, filterProducts, searchProducts, sortProducts } from "@/lib/filters";
import { ProductFiltersState, SortOption } from "@/types/product";

export default function ProductsClient() {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<ProductFiltersState>(() => {
    const brand = searchParams.get("brand");
    return brand ? { ...EMPTY_FILTERS, brands: [brand] } : EMPTY_FILTERS;
  });
  const [sort, setSort] = useState<SortOption>(
    () => (searchParams.get("sort") as SortOption | null) ?? "featured"
  );
  const [query, setQuery] = useState(() => searchParams.get("q") ?? "");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const allProducts = useMemo(() => getAllProducts(), []);

  const results = useMemo(() => {
    let list = filterProducts(allProducts, filters);
    list = searchProducts(list, query);
    return sortProducts(list, sort);
  }, [allProducts, filters, query, sort]);

  const activeCount = countActiveFilters(filters);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">All Smartphones</h1>
        <p className="mt-2 text-sm text-muted">{results.length} smartphones available</p>
      </div>

      <div className="mb-6 flex items-center gap-3 rounded-full border border-border bg-surface px-4 py-3">
        <Search size={17} className="shrink-0 text-muted" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          type="text"
          placeholder="Search smartphones, brands, models..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setQuery("")}
            className="text-muted transition-colors hover:text-foreground"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold">Filters</h2>
              {activeCount > 0 && (
                <button
                  type="button"
                  onClick={() => setFilters(EMPTY_FILTERS)}
                  className="text-xs font-medium text-accent transition-opacity hover:opacity-70"
                >
                  Clear all
                </button>
              )}
            </div>
            <ProductFilters filters={filters} onChange={setFilters} />
          </div>
        </aside>

        <div>
          <div className="mb-6 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-medium transition-colors hover:border-foreground lg:hidden"
            >
              <SlidersHorizontal size={15} />
              Filters
              {activeCount > 0 && (
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-accent-foreground">
                  {activeCount}
                </span>
              )}
            </button>
            <div className="ml-auto">
              <SortDropdown value={sort} onChange={setSort} />
            </div>
          </div>

          <ProductGrid products={results} />
        </div>
      </div>

      <FilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onClear={() => setFilters(EMPTY_FILTERS)}
        resultCount={results.length}
      >
        <ProductFilters filters={filters} onChange={setFilters} />
      </FilterDrawer>
    </div>
  );
}
