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

const COMPARE_KEY = "phoneshop.compare";
const MAX_COMPARE = 3;

interface CompareContextValue {
  productIds: number[];
  isComparing: (id: number) => boolean;
  toggleCompare: (id: number, name?: string) => void;
  removeFromCompare: (id: number) => void;
  clearCompare: () => void;
  maxCompare: number;
}

const CompareContext = createContext<CompareContextValue | null>(null);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [productIds, setProductIds] = useState<number[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    // One-time hydration from localStorage after mount (unavailable during SSR).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProductIds(readStorage<number[]>(COMPARE_KEY, []));
     
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) writeStorage(COMPARE_KEY, productIds);
  }, [productIds, hydrated]);

  const isComparing = (id: number) => productIds.includes(id);

  const toggleCompare = (id: number, name?: string) => {
    if (productIds.includes(id)) {
      setProductIds((prev) => prev.filter((p) => p !== id));
      return;
    }
    if (productIds.length >= MAX_COMPARE) {
      showToast(`You can compare up to ${MAX_COMPARE} phones at a time`, "error");
      return;
    }
    setProductIds((prev) => [...prev, id]);
    showToast(name ? `${name} added to compare` : "Added to compare", "success");
  };

  const removeFromCompare = (id: number) => {
    setProductIds((prev) => prev.filter((p) => p !== id));
  };

  const clearCompare = () => setProductIds([]);

  return (
    <CompareContext.Provider
      value={{
        productIds,
        isComparing,
        toggleCompare,
        removeFromCompare,
        clearCompare,
        maxCompare: MAX_COMPARE,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare(): CompareContextValue {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error("useCompare must be used within a CompareProvider");
  return ctx;
}
