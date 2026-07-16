"use client";

import { Skeleton } from "@/components/design-system/ui/skeleton";

function CardSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="rounded-xl border border-border/60 bg-card/50 p-5 shadow-sm relative overflow-hidden before:absolute before:inset-0 before:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.03)]" aria-hidden="true">
      <div className="mb-3 flex items-center justify-between">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-5 w-20 rounded-full" />
      </div>
      <Skeleton className="mb-2 h-6 w-48" />
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} className="mb-2 h-3 w-full last:w-3/4" />
      ))}
      <div className="mt-4 flex gap-2">
        <Skeleton className="h-8 w-28 rounded-md" />
        <Skeleton className="h-8 w-20 rounded-md" />
      </div>
    </div>
  );
}

function MetricRowSkeleton() {
  return (
    <div className="space-y-1.5" aria-hidden="true">
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-4 w-8" />
      </div>
      <Skeleton className="h-1.5 w-full rounded-full" />
      <Skeleton className="h-3 w-48" />
    </div>
  );
}

function ActionTileSkeleton() {
  return (
    <div className="rounded-xl border border-border/60 bg-card/50 p-4 relative overflow-hidden before:absolute before:inset-0 before:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.03)]" aria-hidden="true">
      <Skeleton className="mb-2 h-9 w-9 rounded-md" />
      <Skeleton className="mb-1 h-4 w-24" />
      <Skeleton className="h-3 w-32" />
    </div>
  );
}

function TimelineItemSkeleton() {
  return (
    <div className="flex gap-3 pb-5" aria-hidden="true">
      <Skeleton className="h-9 w-9 shrink-0 rounded-full" />
      <div className="flex-1 space-y-1.5">
        <Skeleton className="h-4 w-36" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-24" />
      </div>
    </div>
  );
}

function AchievementSkeleton() {
  return (
    <div className="rounded-xl border border-border/60 bg-muted/20 p-4 text-center relative overflow-hidden before:absolute before:inset-0 before:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.03)]" aria-hidden="true">
      <Skeleton className="mx-auto mb-2 h-10 w-10 rounded-full" />
      <Skeleton className="mx-auto mb-1 h-3 w-20" />
      <Skeleton className="mx-auto h-3 w-16" />
    </div>
  );
}

export function CommandCenterSkeleton() {
  return (
    <div
      className="space-y-8"
      role="status"
      aria-label="Loading Command Center"
      aria-live="polite"
    >
      {/* Welcome header skeleton */}
      <div className="space-y-3" aria-hidden="true">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-8 w-64" />
        <div className="flex gap-2">
          <Skeleton className="h-5 w-24 rounded-full" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-8 w-32 rounded-md" />
          <Skeleton className="h-8 w-28 rounded-md" />
        </div>
      </div>

      {/* Mentor card skeleton */}
      <CardSkeleton rows={2} />

      {/* Health score skeleton */}
      <div className="rounded-lg border bg-card p-5">
        <div className="mb-6 flex items-center gap-4" aria-hidden="true">
          <Skeleton className="h-20 w-20 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-4 w-40" />
          </div>
        </div>
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <MetricRowSkeleton key={i} />
          ))}
        </div>
      </div>

      {/* Quick actions skeleton */}
      <div>
        <Skeleton className="mb-3 h-5 w-32" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <ActionTileSkeleton key={i} />
          ))}
        </div>
      </div>

      {/* Active decisions skeleton */}
      <div>
        <Skeleton className="mb-3 h-5 w-36" />
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <CardSkeleton key={i} rows={1} />
          ))}
        </div>
      </div>

      {/* Activity timeline skeleton */}
      <div>
        <Skeleton className="mb-4 h-5 w-32" />
        <div className="rounded-lg border bg-card p-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <TimelineItemSkeleton key={i} />
          ))}
        </div>
      </div>

      {/* Achievements skeleton */}
      <div>
        <Skeleton className="mb-3 h-5 w-28" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <AchievementSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
