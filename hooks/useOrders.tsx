"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { CartItem, Order, OrderItem } from "@/types/product";
import { readStorage, writeStorage } from "@/lib/storage";

const ORDERS_KEY = "phoneshop.orders";

function generateOrderId(): string {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = Math.floor(100 + Math.random() * 900);
  return `NX-${stamp}${rand}`;
}

interface CheckoutTotals {
  subtotal: number;
  shipping: number;
  discount?: number;
  total: number;
}

interface OrdersContextValue {
  orders: Order[];
  createOrder: (items: CartItem[], totals: CheckoutTotals) => Order;
  getOrderById: (id: string) => Order | undefined;
}

const OrdersContext = createContext<OrdersContextValue | null>(null);

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // One-time hydration from localStorage after mount (unavailable during SSR).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOrders(readStorage<Order[]>(ORDERS_KEY, []));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) writeStorage(ORDERS_KEY, orders);
  }, [orders, hydrated]);

  const createOrder = (items: CartItem[], totals: CheckoutTotals): Order => {
    // Snapshot each line item so the order stays accurate even if the
    // underlying product's price or details change later.
    const orderItems: OrderItem[] = items.map((item) => ({
      productId: item.productId,
      slug: item.slug,
      name: item.name,
      brand: item.brand,
      image: item.image,
      color: item.color,
      storage: item.storage,
      ram: item.ram,
      unitPrice: item.price,
      quantity: item.quantity,
      itemTotal: item.price * item.quantity,
    }));

    const order: Order = {
      id: generateOrderId(),
      date: new Date().toISOString(),
      items: orderItems,
      subtotal: totals.subtotal,
      shipping: totals.shipping,
      discount: totals.discount ?? 0,
      total: totals.total,
      status: "Processing",
    };

    setOrders((prev) => [order, ...prev]);
    return order;
  };

  const getOrderById = (id: string) => orders.find((o) => o.id === id);

  return (
    <OrdersContext.Provider value={{ orders, createOrder, getOrderById }}>
      {children}
    </OrdersContext.Provider>
  );
}

export function useOrders(): OrdersContextValue {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error("useOrders must be used within an OrdersProvider");
  return ctx;
}
