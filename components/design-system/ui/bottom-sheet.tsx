"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/design-system/ui/button";

type BottomSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
  title?: string;
  className?: string;
};

export function BottomSheet({ open, onOpenChange, children, title, className }: BottomSheetProps) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onOpenChange(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onOpenChange]);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            className="fixed inset-0 z-overlay bg-black/50 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onOpenChange(false)}
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? "sheet-title" : undefined}
            className={cn(
              "fixed inset-x-0 bottom-0 z-overlay max-h-[85vh] rounded-t-xl border bg-background shadow-lg glass-panel md:hidden",
              className,
            )}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.25, ease: [0, 0, 0.2, 1] }}
          >
            <div className="flex justify-center py-2">
              <div className="h-1 w-10 rounded-full bg-muted" aria-hidden="true" />
            </div>
            <div className="flex items-center justify-between px-5 pb-3">
              {title ? (
                <h2 id="sheet-title" className="text-h3 font-semibold">
                  {title}
                </h2>
              ) : (
                <span />
              )}
              <Button variant="ghost" size="icon" onClick={() => onOpenChange(false)} aria-label="Close">
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="overflow-y-auto px-5 pb-6">{children}</div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
