"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { CartItem, Product } from "@/types/product";
import { readStorage, writeStorage } from "@/lib/storage";
import { useToast } from "@/hooks/useToast";

const CART_KEY = "phoneshop.cart";
const SHIPPING_THRESHOLD = 500;
const SHIPPING_COST = 15;

function lineKey(item: Pick<CartItem, "productId" | "color" | "storage" | "ram">) {
  return `${item.productId}-${item.color}-${item.storage}-${item.ram}`;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (
    product: Product,
    options: { color: string; storage: string; ram: string; quantity?: number }
  ) => void;
  removeFromCart: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  lineKeyOf: typeof lineKey;
  totalItems: number;
  subtotal: number;
  shipping: number;
  total: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    // One-time hydration from localStorage after mount (unavailable during SSR).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(readStorage<CartItem[]>(CART_KEY, []));
     
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) writeStorage(CART_KEY, items);
  }, [items, hydrated]);

  const addToCart: CartContextValue["addToCart"] = (product, options) => {
    const quantity = options.quantity ?? 1;
    const key = lineKey({
      productId: product.id,
      color: options.color,
      storage: options.storage,
      ram: options.ram,
    });
    setItems((prev) => {
      const existing = prev.find((i) => lineKey(i) === key);
      if (existing) {
        return prev.map((i) =>
          lineKey(i) === key ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      const newItem: CartItem = {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        brand: product.brand,
        image: product.image,
        price: product.price,
        color: options.color,
        storage: options.storage,
        ram: options.ram,
        quantity,
      };
      return [...prev, newItem];
    });
    showToast(`${product.name} added to cart`, "success");
  };

  const removeFromCart = (key: string) => {
    setItems((prev) => prev.filter((i) => lineKey(i) !== key));
    showToast("Removed from cart", "info");
  };

  const updateQuantity = (key: string, quantity: number) => {
    // Quantity can never drop below 1 here — removing a line item is a
    // separate, explicit action via removeFromCart.
    const clamped = Math.max(1, quantity);
    setItems((prev) =>
      prev.map((i) => (lineKey(i) === key ? { ...i, quantity: clamped } : i))
    );
  };

  const clearCart = () => setItems([]);

  const { totalItems, subtotal } = useMemo(() => {
    return items.reduce(
      (acc, i) => ({
        totalItems: acc.totalItems + i.quantity,
        subtotal: acc.subtotal + i.price * i.quantity,
      }),
      { totalItems: 0, subtotal: 0 }
    );
  }, [items]);

  const shipping = items.length === 0 || subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        lineKeyOf: lineKey,
        totalItems,
        subtotal,
        shipping,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
