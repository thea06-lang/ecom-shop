"use client";

import { CheckCircle2, Info, XCircle, X } from "lucide-react";
import { useToast } from "@/hooks/useToast";

const ICONS = {
  success: CheckCircle2,
  info: Info,
  error: XCircle,
};

export default function ToastContainer() {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="pointer-events-none fixed top-20 left-1/2 z-[100] flex w-full max-w-sm -translate-x-1/2 flex-col gap-2 px-4">
      {toasts.map((toast) => {
        const Icon = ICONS[toast.variant];
        return (
          <div
            key={toast.id}
            className="animate-toast-in pointer-events-auto flex items-center gap-2.5 rounded-full border border-border bg-background/95 px-4 py-3 shadow-lg backdrop-blur"
          >
            <Icon size={18} className="shrink-0 text-accent" />
            <p className="flex-1 text-sm font-medium text-foreground">{toast.text}</p>
            <button
              type="button"
              aria-label="Dismiss"
              onClick={() => dismissToast(toast.id)}
              className="text-muted transition-colors hover:text-foreground"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
