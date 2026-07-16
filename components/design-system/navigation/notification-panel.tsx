"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/design-system/ui/button";
import { EmptyState } from "@/components/design-system/feedback/empty-state";
import { Bell } from "lucide-react";

export type NotificationItem = {
  id: string;
  title: string;
  description?: string;
  read?: boolean;
  onClick?: () => void;
};

type NotificationPanelProps = {
  notifications: NotificationItem[];
  onMarkRead?: (id: string) => void;
  onDismiss?: (id: string) => void;
  className?: string;
};

export function NotificationPanel({ notifications, onMarkRead, onDismiss, className }: NotificationPanelProps) {
  if (!notifications.length) {
    return <EmptyState icon={Bell} title="You're all caught up" description="No new notifications." className={className} />;
  }

  return (
    <ul className={cn("divide-y divide-border", className)} role="list">
      {notifications.map((n) => (
        <li key={n.id} className={cn("p-4 transition-opacity", n.read && "opacity-60")}>
          <button
            type="button"
            className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            onClick={() => {
              onMarkRead?.(n.id);
              n.onClick?.();
            }}
          >
            <p className="text-sm font-medium">{n.title}</p>
            {n.description ? <p className="mt-1 text-body-sm text-muted-foreground">{n.description}</p> : null}
          </button>
          {onDismiss ? (
            <Button variant="ghost" size="sm" className="mt-2 h-7 px-2 text-caption" onClick={() => onDismiss(n.id)}>
              Dismiss
            </Button>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
