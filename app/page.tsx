import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import ProductCarousel from "@/components/ProductCarousel";
import BrandCard from "@/components/BrandCard";
import ProductGrid from "@/components/ProductGrid";
import DealsSection from "@/components/DealsSection";
import WhyShopWithUs from "@/components/WhyShopWithUs";
import Newsletter from "@/components/Newsletter";
import { brands } from "@/data/brands";
import { getPopularProducts, getFeaturedProducts } from "@/data/products";

export default function Home() {
  const popular = getPopularProducts();
  const featured = getFeaturedProducts().slice(0, 8);

  return (
    <>
      <Hero />

      <section id="popular" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-accent">Trending</p>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Popular Smartphones</h2>
        </div>
        <ProductCarousel products={popular} />
      </section>

      <section className="bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="mb-1 text-xs font-medium uppercase tracking-wide text-accent">Explore</p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Shop by Brand</h2>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {brands.map((brand) => (
              <BrandCard key={brand.slug} brand={brand} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="mb-1 text-xs font-medium uppercase tracking-wide text-accent">Curated</p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Featured Products</h2>
          </div>
          <Link
            href="/products"
            className="hidden items-center gap-1 text-sm font-medium text-foreground transition-opacity hover:opacity-70 sm:flex"
          >
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <ProductGrid products={featured} />
      </section>

      <DealsSection />
      <WhyShopWithUs />
      <Newsletter />
    </>
  );
}
