import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getDealProducts } from "@/data/products";
import DealCard from "@/components/DealCard";

export default function DealsSection() {
  const deals = getDealProducts().slice(0, 4);
  if (deals.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-accent">Save now</p>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Limited-Time Deals</h2>
        </div>
        <Link
          href="/deals"
          className="hidden items-center gap-1 text-sm font-medium text-foreground transition-opacity hover:opacity-70 sm:flex"
        >
          View all <ArrowRight size={14} />
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {deals.map((product) => (
          <DealCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
