export interface Brand {
  name: string;
  slug: string;
  color: string;
  tagline: string;
}

export const brands: Brand[] = [
  { name: "Apple", slug: "apple", color: "#1d1d1f", tagline: "Think different." },
  { name: "Samsung", slug: "samsung", color: "#1428a0", tagline: "Do what you can't." },
  { name: "Google", slug: "google", color: "#4285f4", tagline: "Ambient intelligence." },
  { name: "Xiaomi", slug: "xiaomi", color: "#ff6900", tagline: "Innovation for everyone." },
  { name: "OnePlus", slug: "oneplus", color: "#eb0028", tagline: "Never settle." },
  { name: "Nothing", slug: "nothing", color: "#1a1a1a", tagline: "Glimpse of the future." },
];

export function getBrandBySlug(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug);
}
