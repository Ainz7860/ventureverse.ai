"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { APP_NAME, DECISION_FLOW_STEPS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/design-system/ui/button";

import { AnimatePresence, motion } from "framer-motion";

export function DecisionFlowLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const params = useParams();
  const decisionId = params.id as string;
  const currentStep = pathname.split("/").pop() ?? "frame";

  return (
    <div className="fixed inset-0 z-0 flex flex-col bg-background">
      <header className="flex h-14 items-center border-b border-border/60 glass-panel px-4 shadow-sm z-10">
        <Link href="/" className="text-sm font-semibold flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded bg-primary/10 text-primary">
            <span className="text-xs">✦</span>
          </div>
          {APP_NAME}
        </Link>
        <Button variant="ghost" size="sm" className="ml-auto hover:bg-muted/50 transition-colors" asChild>
          <Link href="/decisions">Exit</Link>
        </Button>
      </header>

      <nav
        className="flex gap-2 overflow-x-auto border-b border-border/60 bg-muted/20 px-4 py-2.5 z-10 no-scrollbar shadow-sm relative"
        aria-label="Decision flow steps"
      >
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        {DECISION_FLOW_STEPS.map((step) => {
          const href = `/decisions/${decisionId}/${step}`;
          const active = currentStep === step;
          return (
            <Link
              key={step}
              href={href}
              className={cn(
                "relative whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-medium capitalize transition-all duration-300",
                active ? "text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
              )}
              aria-current={active ? "step" : undefined}
            >
              {active && (
                <motion.span
                  layoutId="decision-flow-active-step"
                  className="absolute inset-0 rounded-md bg-background border border-border/80 shadow-sm"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{step}</span>
            </Link>
          );
        })}
      </nav>

      <main id="main-content" className="flex flex-1 flex-col overflow-hidden relative bg-gradient-to-b from-background to-muted/10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
            transition={{ type: "spring", stiffness: 300, damping: 26, mass: 0.8 }}
            className="flex-1 flex flex-col h-full w-full overflow-hidden"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
