"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { Product } from "@/types/product";
import { formatPrice } from "@/lib/format";
import { useCompare } from "@/hooks/useCompare";

interface Row {
  label: string;
  value: (p: Product) => string;
}

const ROWS: Row[] = [
  { label: "Price", value: (p) => formatPrice(p.price) },
  { label: "Rating", value: (p) => `${p.rating.toFixed(1)} (${p.reviews.toLocaleString()} reviews)` },
  { label: "Display", value: (p) => p.display },
  { label: "Processor", value: (p) => p.processor },
  { label: "RAM", value: (p) => p.ram.join(" / ") },
  { label: "Storage", value: (p) => p.storage.join(" / ") },
  { label: "Rear Camera", value: (p) => p.rearCamera },
  { label: "Front Camera", value: (p) => p.frontCamera },
  { label: "Battery", value: (p) => p.battery },
  { label: "Charging", value: (p) => p.charging },
  { label: "Operating System", value: (p) => p.operatingSystem },
  { label: "Weight", value: (p) => p.weight },
];

export default function ComparisonTable({ products }: { products: Product[] }) {
  const { removeFromCompare } = useCompare();

  return (
    <div className="overflow-x-auto rounded-3xl border border-border">
      <table className="w-full min-w-[640px] border-collapse text-sm">
        <thead>
          <tr>
            <th className="w-40 border-b border-border bg-surface p-4 text-left align-bottom text-xs font-medium uppercase tracking-wide text-muted sm:w-56">
              Specification
            </th>
            {products.map((p) => (
              <th key={p.id} className="min-w-[180px] border-b border-border bg-surface p-4 align-top">
                <div className="flex flex-col items-start gap-2">
                  <div className="flex w-full items-start justify-between">
                    <div className="relative h-16 w-16 overflow-hidden rounded-xl bg-background">
                      <Image src={p.image} alt={p.name} fill className="object-cover" sizes="64px" />
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${p.name} from comparison`}
                      onClick={() => removeFromCompare(p.id)}
                      className="text-muted transition-colors hover:text-foreground"
                    >
                      <X size={16} />
                    </button>
                  </div>
                  <Link href={`/products/${p.slug}`} className="text-left text-sm font-semibold leading-tight hover:underline">
                    {p.name}
                  </Link>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row) => {
            const values = products.map((p) => row.value(p));
            const differs = new Set(values).size > 1;
            return (
              <tr key={row.label} className={differs ? "bg-accent/[0.04]" : ""}>
                <td className="border-b border-border p-4 text-xs font-medium uppercase tracking-wide text-muted">
                  {row.label}
                </td>
                {values.map((v, i) => (
                  <td key={products[i].id} className="border-b border-border p-4 text-foreground">
                    {v}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
