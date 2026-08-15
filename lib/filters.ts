import { Product, ProductFiltersState, SortOption } from "@/types/product";

export interface PriceRange {
  id: string;
  label: string;
  min: number;
  max: number | null;
}

export const PRICE_RANGES: PriceRange[] = [
  { id: "under-300", label: "Under $300", min: 0, max: 300 },
  { id: "300-500", label: "$300 – $500", min: 300, max: 500 },
  { id: "500-800", label: "$500 – $800", min: 500, max: 800 },
  { id: "800-1200", label: "$800 – $1200", min: 800, max: 1200 },
  { id: "1200-plus", label: "$1200+", min: 1200, max: null },
];

export const STORAGE_OPTIONS = ["128GB", "256GB", "512GB", "1TB"];
export const RAM_OPTIONS = ["6GB", "8GB", "12GB", "16GB"];

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
];

export const EMPTY_FILTERS: ProductFiltersState = {
  brands: [],
  priceRanges: [],
  storage: [],
  ram: [],
};

export function filterProducts(products: Product[], filters: ProductFiltersState): Product[] {
  return products.filter((p) => {
    if (filters.brands.length > 0 && !filters.brands.includes(p.brand)) return false;

    if (filters.priceRanges.length > 0) {
      const matchesRange = filters.priceRanges.some((id) => {
        const range = PRICE_RANGES.find((r) => r.id === id);
        if (!range) return false;
        return p.price >= range.min && (range.max === null || p.price < range.max);
      });
      if (!matchesRange) return false;
    }

    if (filters.storage.length > 0 && !p.storage.some((s) => filters.storage.includes(s))) return false;
    if (filters.ram.length > 0 && !p.ram.some((r) => filters.ram.includes(r))) return false;

    return true;
  });
}

export function sortProducts(products: Product[], sort: SortOption): Product[] {
  const list = [...products];
  switch (sort) {
    case "newest":
      return list.sort((a, b) => b.releaseYear - a.releaseYear || b.id - a.id);
    case "price-asc":
      return list.sort((a, b) => a.price - b.price);
    case "price-desc":
      return list.sort((a, b) => b.price - a.price);
    case "rating":
      return list.sort((a, b) => b.rating - a.rating);
    case "featured":
    default:
      return list.sort((a, b) => Number(b.featured) - Number(a.featured));
  }
}

export function searchProducts(products: Product[], query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return products;
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.shortSpec.toLowerCase().includes(q)
  );
}

export function countActiveFilters(filters: ProductFiltersState): number {
  return filters.brands.length + filters.priceRanges.length + filters.storage.length + filters.ram.length;
}
