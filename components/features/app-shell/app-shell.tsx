"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  ListChecks,
  TrendingUp,
  Settings,
  Bell,
  PanelLeftClose,
  PanelLeft,
  Bot,
  Files,
  Globe,
  FileText,
  Sparkles,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { APP_NAME, NAV_ITEMS } from "@/lib/constants";
import { Button } from "@/components/design-system/ui/button";
import { NavItem } from "@/components/design-system/navigation/nav-item";
import { AmbientBackground } from "@/components/design-system/layout/ambient-background";
import { PageTransition } from "@/components/design-system/layout/page-transition";
import { CursorSpotlight } from "@/components/design-system/layout/cursor-spotlight";
import { useShellStore } from "@/stores/overlay-store";
import { useOverlayStore } from "@/stores/overlay-store";
import { useMentorStore } from "@/stores/mentor-store";
import { AssistPanel } from "@/components/overlays/assist-panel";
import { ProjectSwitcher } from "@/components/projects/project-switcher";

const iconMap = {
  LayoutDashboard,
  ListChecks,
  TrendingUp,
  Settings,
  Files,
  Globe,
  FileText,
};

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useShellStore();
  const { openOverlay } = useOverlayStore();
  const { togglePanel, isOpen: mentorOpen } = useMentorStore();

  return (
    <div className="relative flex h-screen overflow-hidden bg-background">
      {/* Cursor spotlight effect */}
      <CursorSpotlight />

      {/* Ambient background orbs */}
      <AmbientBackground intensity="medium" />

      {/* Subtle grid overlay */}
      <div
        className="pointer-events-none fixed inset-0 grid-bg opacity-[0.035]"
        aria-hidden="true"
      />

      {/* ── Sidebar ── */}
      <motion.aside
        animate={{ width: sidebarCollapsed ? 68 : 240 }}
        transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}
        className="relative z-raised hidden glass-panel border-r md:flex md:flex-col overflow-hidden"
        style={{ borderColor: "hsl(var(--border))" }}
        aria-label="Primary navigation"
      >
        {/* Sidebar top glow line */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, hsl(var(--primary) / 0.6), transparent)",
          }}
          aria-hidden="true"
        />

        {/* Logo area */}
        <div className="flex h-14 items-center border-b px-3" style={{ borderColor: "hsl(var(--border))" }}>
          <AnimatePresence mode="wait">
            {!sidebarCollapsed ? (
              <motion.div
                key="expanded"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-2.5 px-1 flex-1 min-w-0"
              >
                <Link href="/" className="flex items-center gap-2.5">
                  <div className="relative flex h-8 w-8 items-center justify-center rounded-lg shrink-0"
                    style={{
                      background: "linear-gradient(135deg, hsl(var(--primary) / 0.2), hsl(var(--brand-accent) / 0.15))",
                      border: "1px solid hsl(var(--primary) / 0.3)",
                      boxShadow: "0 0 16px -4px hsl(var(--primary) / 0.4), inset 0 1px 0 rgba(255,255,255,0.1)",
                    }}
                  >
                    <Sparkles className="h-4 w-4 text-primary" />
                    {/* Inner glow */}
                    <div
                      className="absolute inset-0 rounded-lg"
                      style={{
                        background: "radial-gradient(circle at 50% 0%, hsl(var(--primary) / 0.15) 0%, transparent 70%)",
                      }}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="text-sm font-bold tracking-tight text-foreground block truncate">{APP_NAME}</span>
                    <span className="text-[10px] font-medium" style={{ color: "hsl(var(--primary))", letterSpacing: "0.08em" }}>AI OPERATING SYSTEM</span>
                  </div>
                </Link>
              </motion.div>
            ) : (
              <motion.div
                key="collapsed"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className="mx-auto"
              >
                <Link
                  href="/"
                  className="flex h-8 w-8 items-center justify-center rounded-lg"
                  style={{
                    background: "linear-gradient(135deg, hsl(var(--primary) / 0.2), hsl(var(--brand-accent) / 0.15))",
                    border: "1px solid hsl(var(--primary) / 0.3)",
                    boxShadow: "0 0 16px -4px hsl(var(--primary) / 0.4)",
                  }}
                  aria-label={APP_NAME}
                >
                  <Sparkles className="h-4 w-4 text-primary" />
                </Link>
              </motion.div>
            )}
          </AnimatePresence>

          {!sidebarCollapsed && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 shrink-0 ml-auto text-muted-foreground hover:text-foreground hover:bg-white/5"
              onClick={toggleSidebar}
              aria-label="Collapse sidebar"
            >
              <PanelLeftClose className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Nav items */}
        <nav className="flex flex-1 flex-col gap-0.5 p-2">
          {NAV_ITEMS.map((item) => (
            <NavItem key={item.href} item={item} collapsed={sidebarCollapsed} />
          ))}
        </nav>

        {/* Expand button when collapsed */}
        {sidebarCollapsed && (
          <div className="flex items-center justify-center p-2 border-t" style={{ borderColor: "hsl(var(--border))" }}>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-white/5"
              onClick={toggleSidebar}
              aria-label="Expand sidebar"
            >
              <PanelLeft className="h-4 w-4" />
            </Button>
          </div>
        )}

        {/* AI Mentor CTA */}
        {!sidebarCollapsed && (
          <div className="border-t p-3" style={{ borderColor: "hsl(var(--border))" }}>
            <div
              className="relative rounded-xl p-3 overflow-hidden"
              style={{
                background: "linear-gradient(135deg, hsl(var(--primary) / 0.12) 0%, hsl(var(--brand-accent) / 0.08) 100%)",
                border: "1px solid hsl(var(--primary) / 0.2)",
              }}
            >
              {/* CTA glow */}
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: "linear-gradient(90deg, transparent, hsl(var(--primary) / 0.5), transparent)" }}
                aria-hidden="true"
              />
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="flex h-6 w-6 items-center justify-center rounded-md"
                  style={{
                    background: "hsl(var(--primary) / 0.15)",
                    border: "1px solid hsl(var(--primary) / 0.3)",
                  }}
                >
                  <Zap className="h-3.5 w-3.5 text-primary" />
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: "hsl(var(--primary))" }}>
                  AI Mentor
                </p>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed mb-2.5">
                Strategic guidance, always one click away.
              </p>
              <Button
                variant="default"
                size="sm"
                className="h-8 w-full text-xs font-semibold"
                style={{
                  background: "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--brand-accent)))",
                  boxShadow: "0 4px 16px -4px hsl(var(--primary) / 0.5)",
                }}
                onClick={togglePanel}
              >
                <Bot className="mr-1.5 h-3.5 w-3.5" />
                Open Mentor
              </Button>
            </div>
          </div>
        )}
      </motion.aside>

      {/* ── Main content area ── */}
      <div className="relative z-raised flex min-h-0 min-w-0 flex-1 flex-col">
        {/* Header */}
        <header
          className="sticky top-0 z-raised flex h-14 items-center gap-4 border-b px-4 glass-panel"
          style={{ borderColor: "hsl(var(--border))" }}
        >
          {/* Mobile logo */}
          <div className="md:hidden">
            <Link href="/" className="flex items-center gap-2 text-sm font-semibold">
              <Sparkles className="h-4 w-4 text-primary" />
              {APP_NAME}
            </Link>
          </div>

          {/* Project switcher */}
          <div className="hidden md:flex ml-1">
            <ProjectSwitcher />
          </div>

          {/* Header right actions */}
          <div className="ml-auto flex items-center gap-1">
            {/* AI Mentor button */}
            <Button
              variant="ghost"
              size="icon"
              aria-label="AI Mentor"
              onClick={togglePanel}
              className={cn(
                "relative h-9 w-9 transition-all duration-200",
                mentorOpen
                  ? "text-primary"
                  : "text-muted-foreground hover:text-primary",
              )}
              style={mentorOpen ? {
                background: "hsl(var(--primary) / 0.12)",
                boxShadow: "0 0 16px -4px hsl(var(--primary) / 0.4)",
              } : undefined}
            >
              <Bot className="h-[18px] w-[18px]" />
              {mentorOpen && (
                <motion.span
                  layoutId="mentor-active"
                  className="absolute inset-0 rounded-md"
                  style={{ border: "1px solid hsl(var(--primary) / 0.4)" }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </Button>

            {/* Notifications */}
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 text-muted-foreground hover:text-foreground"
              aria-label="Notifications"
              onClick={() => openOverlay("notifications")}
            >
              <Bell className="h-[18px] w-[18px]" />
            </Button>

            {/* Profile */}
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-lg px-3"
              asChild
            >
              <Link href="/settings">Profile</Link>
            </Button>
          </div>
        </header>

        {/* Page content */}
        <main id="main-content" className="flex-1 min-h-0 overflow-y-auto pb-20 md:pb-6 relative">
          <PageTransition className="mx-auto w-full max-w-5xl px-4 py-6 md:px-8">
            {children}
          </PageTransition>
        </main>
      </div>

      {/* Mobile bottom nav */}
      <MobileBottomNav pathname={pathname} />
      <AssistPanel />
    </div>
  );
}

function MobileBottomNav({ pathname }: { pathname: string }) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-raised border-t glass-panel pb-safe md:hidden"
      style={{ borderColor: "hsl(var(--border))" }}
      aria-label="Mobile navigation"
    >
      <div className="flex h-14 items-center justify-around px-1">
        {NAV_ITEMS.slice(0, 5).map((item) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap];
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex flex-col items-center gap-0.5 px-2 py-1.5 text-[10px] font-medium transition-colors",
                active ? "text-primary" : "text-muted-foreground",
              )}
              aria-current={active ? "page" : undefined}
            >
              {active && (
                <motion.span
                  layoutId="mobile-nav-active"
                  className="absolute -top-px left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-primary"
                  style={{ boxShadow: "0 0 8px 2px hsl(var(--primary) / 0.6)" }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              {Icon && <Icon className="h-5 w-5" />}
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
