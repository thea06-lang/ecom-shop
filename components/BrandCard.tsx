import Link from "next/link";
import { Brand } from "@/data/brands";
import { getProductsByBrand } from "@/data/products";

export default function BrandCard({ brand }: { brand: Brand }) {
  const count = getProductsByBrand(brand.name).length;

  return (
    <Link
      href={`/brands/${brand.slug}`}
      className="group flex flex-col items-center gap-4 rounded-3xl border border-border bg-background px-6 py-10 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div
        className="flex h-16 w-16 items-center justify-center rounded-2xl text-xl font-semibold text-white transition-transform duration-300 group-hover:scale-105"
        style={{ backgroundColor: brand.color }}
      >
        {brand.name.charAt(0)}
      </div>
      <div>
        <p className="font-semibold text-foreground">{brand.name}</p>
        <p className="mt-0.5 text-xs text-muted">{count} models</p>
      </div>
    </Link>
  );
}
