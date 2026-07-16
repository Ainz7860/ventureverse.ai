"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertBanner } from "@/components/design-system/feedback/alert-banner";
import { SectionLayout } from "@/components/design-system/layout/page-layout";
import { Button } from "@/components/design-system/ui/button";
import { useOverlayStore } from "@/stores/overlay-store";
import type { Notification } from "@/lib/mock-data/dashboard";

type NotificationsPreviewProps = {
  notifications: Notification[];
  className?: string;
};

export function NotificationsPreview({
  notifications,
  className,
}: NotificationsPreviewProps) {
  const { openOverlay } = useOverlayStore();
  const [dismissed, setDismissed] = useState<string[]>([]);

  const visible = notifications.filter((n) => !dismissed.includes(n.id));
  const unread = visible.filter((n) => !n.read).length;

  function dismiss(id: string) {
    setDismissed((prev) => [...prev, id]);
  }

  return (
    <SectionLayout
      title="Notifications"
      description={unread > 0 ? `${unread} unread` : "All caught up"}
      className={className}
    >
      <div className="space-y-2" role="list" aria-label="Notifications preview">
        <AnimatePresence initial={false}>
          {visible.map((notification) => (
            <motion.div
              key={notification.id}
              role="listitem"
              initial={{ opacity: 0, height: 0, marginBottom: 0 }}
              animate={{ opacity: 1, height: "auto", marginBottom: 8 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <AlertBanner
                variant={notification.type}
                title={notification.title}
                onDismiss={() => dismiss(notification.id)}
              >
                <div className="flex items-center justify-between gap-2">
                  <span>{notification.body}</span>
                  <time className="shrink-0 text-caption text-muted-foreground">
                    {notification.timestamp}
                  </time>
                </div>
              </AlertBanner>
            </motion.div>
          ))}
        </AnimatePresence>

        {visible.length === 0 && (
          <p className="py-4 text-center text-body-sm text-muted-foreground">
            No notifications. You&apos;re all caught up!
          </p>
        )}
      </div>

      <div className="mt-3 flex justify-end">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => openOverlay("notifications")}
        >
          View all notifications
        </Button>
      </div>
    </SectionLayout>
  );
}
