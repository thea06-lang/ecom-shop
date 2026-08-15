import { PackageSearch } from "lucide-react";
import { Product } from "@/types/product";
import ProductCard from "@/components/ProductCard";

export default function ProductGrid({
  products,
  emptyTitle = "No smartphones found",
  emptyMessage = "Try adjusting your filters or search terms.",
}: {
  products: Product[];
  emptyTitle?: string;
  emptyMessage?: string;
}) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-border py-24 text-center">
        <PackageSearch size={36} strokeWidth={1.2} className="text-muted" />
        <p className="font-medium text-foreground">{emptyTitle}</p>
        <p className="max-w-xs text-sm text-muted">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
