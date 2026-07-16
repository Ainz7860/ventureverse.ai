"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ListChecks,
  TrendingUp,
  Settings,
  Files,
  Globe,
  FileText,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/design-system/ui/tooltip";

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  ListChecks,
  TrendingUp,
  Settings,
  Files,
  Globe,
  FileText,
};

export type NavItemConfig = {
  href: string;
  label: string;
  icon: keyof typeof iconMap;
};

type NavItemProps = {
  item: NavItemConfig;
  collapsed?: boolean;
  className?: string;
};

export function NavItem({ item, collapsed, className }: NavItemProps) {
  const pathname = usePathname();
  const Icon = iconMap[item.icon];
  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

  const link = (
    <Link
      href={item.href}
      className={cn(
        "group relative flex h-9 items-center gap-3 rounded-lg px-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.97]",
        active
          ? "text-foreground"
          : "text-muted-foreground hover:text-foreground",
        collapsed && "justify-center px-0",
        className,
      )}
      aria-current={active ? "page" : undefined}
    >
      {/* Active background pill */}
      {active && (
        <motion.span
          layoutId="nav-active-pill"
          className="absolute inset-0 rounded-lg"
          style={{
            background: "linear-gradient(135deg, hsl(var(--primary) / 0.12) 0%, hsl(var(--brand-accent) / 0.06) 100%)",
            border: "1px solid hsl(var(--primary) / 0.22)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06), 0 0 16px -6px hsl(var(--primary) / 0.3)",
          }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        />
      )}

      {/* Hover background (non-active) */}
      {!active && (
        <span className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          style={{ background: "hsl(var(--foreground) / 0.04)" }}
        />
      )}

      {/* Icon */}
      <div
        className={cn(
          "relative z-10 flex h-5 w-5 shrink-0 items-center justify-center transition-all duration-300",
          active ? "text-primary scale-110" : "group-hover:scale-105",
        )}
        style={active ? { filter: "drop-shadow(0 0 6px hsl(var(--primary) / 0.5))" } : undefined}
      >
        {Icon && <Icon className="h-[18px] w-[18px]" aria-hidden="true" />}
      </div>

      {/* Label */}
      {!collapsed ? (
        <span className="relative z-10 tracking-tight">{item.label}</span>
      ) : (
        <span className="sr-only">{item.label}</span>
      )}

      {/* Active left indicator bar */}
      {active && !collapsed && (
        <motion.span
          layoutId="nav-active-bar"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full"
          style={{
            background: "hsl(var(--primary))",
            boxShadow: "0 0 8px 2px hsl(var(--primary) / 0.5)",
          }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        />
      )}
    </Link>
  );

  if (collapsed) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>{link}</TooltipTrigger>
        <TooltipContent side="right">{item.label}</TooltipContent>
      </Tooltip>
    );
  }

  return link;
}
