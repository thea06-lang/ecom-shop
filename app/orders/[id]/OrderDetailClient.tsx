"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, PackageX } from "lucide-react";
import { useOrders } from "@/hooks/useOrders";
import { formatPrice, formatDate } from "@/lib/format";
import OrderStatusBadge from "@/components/OrderStatusBadge";

export default function OrderDetailClient({ id }: { id: string }) {
  const { getOrderById } = useOrders();
  const order = getOrderById(id);

  if (!order) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
        <PackageX size={40} strokeWidth={1.2} className="text-muted" />
        <h1 className="text-2xl font-semibold tracking-tight">Order not found</h1>
        <p className="text-sm text-muted">
          We couldn&rsquo;t find an order with that ID on this device.
        </p>
        <Link
          href="/orders"
          className="mt-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
        >
          Back to Order History
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/orders"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft size={15} /> Back to Order History
      </Link>

      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Order {order.id}</h1>
          <p className="mt-2 text-sm text-muted">Placed on {formatDate(order.date)}</p>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
        <ul className="flex flex-col divide-y divide-border">
          {order.items.map((item, i) => (
            <li key={`${item.productId}-${item.color}-${item.storage}-${item.ram}-${i}`} className="flex gap-4 py-6 sm:gap-6">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-surface sm:h-28 sm:w-28">
                <Image src={item.image} alt={item.name} fill className="object-cover" sizes="112px" />
              </div>
              <div className="flex flex-1 flex-col gap-1">
                <p className="text-xs font-medium uppercase tracking-wide text-muted">{item.brand}</p>
                <Link href={`/products/${item.slug}`} className="font-medium hover:underline">
                  {item.name}
                </Link>
                <p className="mt-0.5 text-sm text-muted">
                  {item.color} · {item.storage} · {item.ram}
                </p>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <span className="text-sm text-muted">
                    {formatPrice(item.unitPrice)} × {item.quantity}
                  </span>
                  <span className="font-semibold">{formatPrice(item.itemTotal)}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="h-fit rounded-3xl border border-border bg-surface p-6">
          <h2 className="mb-4 text-lg font-semibold">Order Summary</h2>
          <div className="flex flex-col gap-2.5 text-sm">
            <div className="flex justify-between text-muted">
              <span>Subtotal</span>
              <span className="text-foreground">{formatPrice(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>Shipping</span>
              <span className="text-foreground">
                {order.shipping === 0 ? "Free" : formatPrice(order.shipping)}
              </span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-muted">
                <span>Discount</span>
                <span className="text-foreground">-{formatPrice(order.discount)}</span>
              </div>
            )}
            <div className="mt-2 flex justify-between border-t border-border pt-3 text-base font-semibold">
              <span>Total</span>
              <span>{formatPrice(order.total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
