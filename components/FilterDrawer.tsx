"use client";

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

export default function FilterDrawer({
  open,
  onClose,
  onClear,
  resultCount,
  children,
}: {
  open: boolean;
  onClose: () => void;
  onClear: () => void;
  resultCount: number;
  children: ReactNode;
}) {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div
        aria-hidden={!open}
        onClick={onClose}
        className={`fixed inset-0 z-[70] bg-black/30 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Filters"
        className={`fixed inset-x-0 bottom-0 z-[80] flex max-h-[85vh] flex-col rounded-t-3xl bg-background shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          open ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <span className="mx-auto h-1 w-10 rounded-full bg-border absolute top-2 left-1/2 -translate-x-1/2" />
          <h2 className="text-base font-semibold">Filters</h2>
          <button
            type="button"
            aria-label="Close filters"
            onClick={onClose}
            className="rounded-full p-2 text-muted transition-colors hover:bg-surface hover:text-foreground"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6">{children}</div>

        <div className="flex items-center gap-3 border-t border-border px-6 py-4">
          <button
            type="button"
            onClick={onClear}
            className="rounded-full border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-foreground"
          >
            Clear all
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-full bg-foreground py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
          >
            Show {resultCount} results
          </button>
        </div>
      </div>
    </>
  );
}
