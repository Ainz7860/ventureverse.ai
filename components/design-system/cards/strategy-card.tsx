import { cn } from "@/lib/utils";
import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import { StrategyBadge } from "@/components/design-system/badges/strategy-badge";
import { ConfidenceBadge } from "@/components/design-system/badges/confidence-badge";
import { Button } from "@/components/design-system/ui/button";
import type { StrategyType } from "@/lib/design-system/types";

type StrategyCardProps = {
  type: StrategyType;
  summary: string;
  confidence: number;
  risks?: string[];
  selected?: boolean;
  recommended?: boolean;
  onSelect?: () => void;
  onWhy?: () => void;
  className?: string;
};

const stripColors: Record<StrategyType, string> = {
  low: "bg-strategy-low",
  balanced: "bg-strategy-balanced",
  growth: "bg-strategy-growth",
};

export function StrategyCard({
  type,
  summary,
  confidence,
  risks,
  selected,
  recommended,
  onSelect,
  onWhy,
  className,
}: StrategyCardProps) {
  return (
    <div className={cn("relative overflow-hidden rounded-lg", className)}>
      <div className={cn("absolute inset-x-0 top-0 h-1", stripColors[type])} aria-hidden="true" />
      <SurfaceCard
        title={summary}
        selected={selected}
        badge={
          <div className="flex flex-col items-end gap-1">
            <StrategyBadge type={type} />
            {recommended ? <span className="text-caption text-muted-foreground">Recommended</span> : null}
          </div>
        }
        metadata={<ConfidenceBadge score={confidence} />}
        primaryAction={onSelect ? { label: selected ? "Selected" : "Select", onClick: onSelect } : undefined}
        secondaryAction={onWhy ? { label: "Why?", onClick: onWhy, variant: "ghost" } : undefined}
        className="pt-6"
      >
        {risks?.length ? (
          <ul className="mt-3 space-y-1 text-caption text-muted-foreground">
            {risks.map((r) => (
              <li key={r}>• {r}</li>
            ))}
          </ul>
        ) : null}
      </SurfaceCard>
    </div>
  );
}
