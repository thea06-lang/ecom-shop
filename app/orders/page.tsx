"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Receipt } from "lucide-react";
import { useOrders } from "@/hooks/useOrders";
import { formatPrice, formatDate } from "@/lib/format";
import OrderStatusBadge from "@/components/OrderStatusBadge";

export default function OrdersPage() {
  const { orders } = useOrders();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">Order History</h1>
        <p className="mt-2 text-sm text-muted">
          {orders.length} {orders.length === 1 ? "order" : "orders"} placed
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-border py-24 text-center">
          <Receipt size={36} strokeWidth={1.2} className="text-muted" />
          <p className="font-medium text-foreground">No orders yet</p>
          <p className="max-w-xs text-sm text-muted">
            Orders you complete at checkout will show up here.
          </p>
          <Link
            href="/products"
            className="mt-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
          >
            Browse Smartphones
          </Link>
        </div>
      ) : (
        <ul className="flex flex-col gap-4">
          {orders.map((order) => {
            const itemCount = order.items.reduce((sum, i) => sum + i.quantity, 0);
            const visibleThumbs = order.items.slice(0, 4);
            const overflow = order.items.length - visibleThumbs.length;

            return (
              <li key={order.id}>
                <Link
                  href={`/orders/${order.id}`}
                  className="group flex flex-col gap-4 rounded-3xl border border-border bg-background p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:flex-row sm:items-center sm:gap-6 sm:p-6"
                >
                  <div className="flex flex-1 flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="font-semibold text-foreground">{order.id}</p>
                      <OrderStatusBadge status={order.status} />
                    </div>
                    <p className="text-sm text-muted">
                      {formatDate(order.date)} · {itemCount} {itemCount === 1 ? "item" : "items"}
                    </p>
                    <div className="flex items-center gap-2">
                      {visibleThumbs.map((item, i) => (
                        <div
                          key={`${item.productId}-${i}`}
                          className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-surface"
                        >
                          <Image src={item.image} alt={item.name} fill className="object-cover" sizes="48px" />
                        </div>
                      ))}
                      {overflow > 0 && (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-surface text-xs font-medium text-muted">
                          +{overflow}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end sm:justify-center sm:gap-2">
                    <span className="text-lg font-semibold">{formatPrice(order.total)}</span>
                    <span className="flex items-center gap-1 text-sm font-medium text-muted transition-colors group-hover:text-foreground">
                      View Details <ChevronRight size={15} />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
