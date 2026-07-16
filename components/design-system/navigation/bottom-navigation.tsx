"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ListChecks, TrendingUp, Settings, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavItemConfig } from "@/components/design-system/navigation/nav-item";

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  ListChecks,
  TrendingUp,
  Settings,
};

type BottomNavigationProps = {
  items: NavItemConfig[];
  className?: string;
};

export function BottomNavigation({ items, className }: BottomNavigationProps) {
  const pathname = usePathname();

  return (
    <nav
      className={cn("fixed bottom-0 left-0 right-0 z-raised border-t border-border bg-background", className)}
      aria-label="Mobile navigation"
    >
      <div className="flex h-14 items-center justify-around">
        {items.map((item) => {
          const Icon = iconMap[item.icon];
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex min-w-[44px] flex-col items-center gap-0.5 px-2 py-1 text-[10px] transition-colors",
                active ? "text-primary" : "text-muted-foreground",
              )}
              aria-current={active ? "page" : undefined}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
