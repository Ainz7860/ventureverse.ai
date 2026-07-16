"use client";

import { usePathname } from "next/navigation";
import { AppShell } from "@/components/features/app-shell/app-shell";
import { DecisionFlowLayout } from "@/components/features/decision-flow/decision-flow-layout";

const FLOW_STEP_PATTERN = /\/decisions\/[^/]+\/(frame|review|tree|simulation|strategies|confirm)$/;

export function ShellRouter({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isDecisionFlow = FLOW_STEP_PATTERN.test(pathname);

  if (isDecisionFlow) {
    return <DecisionFlowLayout>{children}</DecisionFlowLayout>;
  }

  return <AppShell>{children}</AppShell>;
}
