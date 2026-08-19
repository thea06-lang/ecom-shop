"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, CheckCircle2 } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useOrders } from "@/hooks/useOrders";
import { formatPrice } from "@/lib/format";

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, clearCart, lineKeyOf, subtotal, shipping, total, totalItems } =
    useCart();
  const { createOrder } = useOrders();
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null);

  const handleCheckout = () => {
    const order = createOrder(items, { subtotal, shipping, discount: 0, total });
    clearCart();
    setPlacedOrderId(order.id);
  };

  if (placedOrderId) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent">
          <CheckCircle2 size={32} />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">Order placed!</h1>
        <p className="text-sm text-muted">
          This is a demo checkout — no payment was processed. Your order{" "}
          <span className="font-medium text-foreground">{placedOrderId}</span> has been saved to your order history.
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={`/orders/${placedOrderId}`}
            className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
          >
            View Order
          </Link>
          <Link
            href="/products"
            className="rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-foreground"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
        <ShoppingBag size={40} strokeWidth={1.2} className="text-muted" />
        <h1 className="text-2xl font-semibold tracking-tight">Your cart is empty</h1>
        <p className="text-sm text-muted">Browse our catalog and add a smartphone to get started.</p>
        <Link
          href="/products"
          className="mt-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
        >
          Browse Smartphones
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-end justify-between">
        <h1 className="text-3xl font-semibold tracking-tight">Your Cart ({totalItems})</h1>
        <button
          type="button"
          onClick={clearCart}
          className="text-sm font-medium text-muted transition-colors hover:text-foreground"
        >
          Clear cart
        </button>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
        <ul className="flex flex-col divide-y divide-border">
          {items.map((item) => {
            const key = lineKeyOf(item);
            return (
              <li key={key} className="flex gap-4 py-6 sm:gap-6">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-surface sm:h-28 sm:w-28">
                  <Image src={item.image} alt={item.name} fill className="object-cover" sizes="112px" />
                </div>
                <div className="flex flex-1 flex-col gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-muted">{item.brand}</p>
                      <p className="font-medium">{item.name}</p>
                      <p className="mt-0.5 text-sm text-muted">
                        {item.color} · {item.storage} · {item.ram}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label="Remove item"
                      onClick={() => removeFromCart(key)}
                      className="text-muted transition-colors hover:text-foreground"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <div className="inline-flex items-center rounded-full border border-border">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => updateQuantity(key, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-surface disabled:opacity-30 disabled:hover:bg-transparent"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-sm font-medium tabular-nums">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => updateQuantity(key, item.quantity + 1)}
                        className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-surface"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <span className="font-semibold">
                      {formatPrice(item.price)} <span className="text-muted font-normal">× {item.quantity}</span>
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="h-fit rounded-3xl border border-border bg-surface p-6">
          <h2 className="mb-4 text-lg font-semibold">Order Summary</h2>
          <div className="flex flex-col gap-2.5 text-sm">
            <div className="flex justify-between text-muted">
              <span>Subtotal</span>
              <span className="text-foreground">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>Estimated shipping</span>
              <span className="text-foreground">{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
            </div>
            <div className="mt-2 flex justify-between border-t border-border pt-3 text-base font-semibold">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleCheckout}
            className="mt-6 w-full rounded-full bg-foreground py-3.5 text-sm font-medium text-background transition-transform duration-200 hover:scale-[1.02] active:scale-95"
          >
            Checkout
          </button>
          <Link
            href="/products"
            className="mt-3 block text-center text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
