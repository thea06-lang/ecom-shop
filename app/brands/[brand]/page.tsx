import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { brands, getBrandBySlug } from "@/data/brands";
import { getProductsByBrand } from "@/data/products";
import ProductGrid from "@/components/ProductGrid";

export function generateStaticParams() {
  return brands.map((b) => ({ brand: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ brand: string }>;
}): Promise<Metadata> {
  const { brand: brandSlug } = await params;
  const brand = getBrandBySlug(brandSlug);
  if (!brand) return { title: "Brand not found — Nexora" };
  return {
    title: `${brand.name} Smartphones — Nexora`,
    description: `Browse every ${brand.name} smartphone available at Nexora.`,
  };
}

export default async function BrandPage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand: brandSlug } = await params;
  const brand = getBrandBySlug(brandSlug);
  if (!brand) notFound();

  const products = getProductsByBrand(brand.name);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 flex items-center gap-5">
        <div
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-2xl font-semibold text-white"
          style={{ backgroundColor: brand.color }}
        >
          {brand.name.charAt(0)}
        </div>
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">{brand.name}</h1>
          <p className="mt-1 text-sm text-muted">
            {brand.tagline} · {products.length} smartphones
          </p>
        </div>
      </div>

      <ProductGrid products={products} />
    </div>
  );
}
