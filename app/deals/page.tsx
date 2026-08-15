import type { Metadata } from "next";
import { Tag } from "lucide-react";
import { getDealProducts } from "@/data/products";
import DealCard from "@/components/DealCard";

export const metadata: Metadata = {
  title: "Deals — Nexora",
  description: "Limited-time discounts on select smartphones.",
};

export default function DealsPage() {
  const deals = getDealProducts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
          <Tag size={20} />
        </div>
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Limited-Time Deals</h1>
          <p className="mt-1 text-sm text-muted">{deals.length} smartphones on sale right now</p>
        </div>
      </div>

      {deals.length === 0 ? (
        <p className="py-24 text-center text-sm text-muted">No active deals right now — check back soon.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {deals.map((product) => (
            <DealCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
