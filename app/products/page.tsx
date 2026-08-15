import { Suspense } from "react";
import type { Metadata } from "next";
import ProductsClient from "./ProductsClient";

export const metadata: Metadata = {
  title: "Smartphones — Nexora",
  description: "Browse, filter, and search every smartphone in the Nexora catalog.",
};

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-24 text-center text-sm text-muted">Loading…</div>}>
      <ProductsClient />
    </Suspense>
  );
}
