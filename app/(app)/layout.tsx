"use client";

import { AppShell } from "@/components/features/app-shell/app-shell";
import { ShellRouter } from "@/components/features/app-shell/shell-router";
import { ErrorBoundary } from "@/components/error-boundary";
import { WhyPanel } from "@/components/overlays/why-panel";
import { GlossaryPopover } from "@/components/overlays/glossary-popover";
import { NotificationDrawer } from "@/components/overlays/notification-drawer";
import { FeedbackModal } from "@/components/overlays/feedback-modal";
import { GlobalSearch } from "@/components/overlays/global-search";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <ErrorBoundary>
      <ShellRouter>{children}</ShellRouter>
      <WhyPanel />
      <GlossaryPopover />
      <NotificationDrawer />
      <FeedbackModal />
      <GlobalSearch />
    </ErrorBoundary>
  );
}
