"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { readStorage, writeStorage } from "@/lib/storage";
import { useToast } from "@/hooks/useToast";

const WISHLIST_KEY = "phoneshop.wishlist";

interface WishlistContextValue {
  productIds: number[];
  isWishlisted: (id: number) => boolean;
  toggleWishlist: (id: number, name?: string) => void;
  removeFromWishlist: (id: number) => void;
  clearWishlist: () => void;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [productIds, setProductIds] = useState<number[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    // One-time hydration from localStorage after mount (unavailable during SSR).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProductIds(readStorage<number[]>(WISHLIST_KEY, []));
     
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) writeStorage(WISHLIST_KEY, productIds);
  }, [productIds, hydrated]);

  const isWishlisted = (id: number) => productIds.includes(id);

  const toggleWishlist = (id: number, name?: string) => {
    if (productIds.includes(id)) {
      setProductIds((prev) => prev.filter((p) => p !== id));
      showToast(name ? `${name} removed from wishlist` : "Removed from wishlist", "info");
    } else {
      setProductIds((prev) => [...prev, id]);
      showToast(name ? `${name} added to wishlist` : "Added to wishlist", "success");
    }
  };

  const removeFromWishlist = (id: number) => {
    setProductIds((prev) => prev.filter((p) => p !== id));
  };

  const clearWishlist = () => setProductIds([]);

  return (
    <WishlistContext.Provider
      value={{ productIds, isWishlisted, toggleWishlist, removeFromWishlist, clearWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within a WishlistProvider");
  return ctx;
}
