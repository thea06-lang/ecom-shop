"use client";

import type { ReactNode } from "react";
import { ToastProvider } from "@/hooks/useToast";
import { CartProvider } from "@/hooks/useCart";
import { WishlistProvider } from "@/hooks/useWishlist";
import { CompareProvider } from "@/hooks/useCompare";
import ToastContainer from "@/components/ToastContainer";
import CartDrawer from "@/components/CartDrawer";
import CompareBar from "@/components/CompareBar";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      <CartProvider>
        <WishlistProvider>
          <CompareProvider>
            {children}
            <CartDrawer />
            <CompareBar />
            <ToastContainer />
          </CompareProvider>
        </WishlistProvider>
      </CartProvider>
    </ToastProvider>
  );
}
