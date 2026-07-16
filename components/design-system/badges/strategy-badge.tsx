import { Rocket, Scale, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/design-system/ui/badge";
import type { StrategyType } from "@/lib/design-system/types";

const config: Record<StrategyType, { label: string; icon: typeof Shield; className: string }> = {
  low: { label: "Low Risk", icon: Shield, className: "border-strategy-low/30 text-strategy-low bg-strategy-low/10" },
  balanced: { label: "Balanced", icon: Scale, className: "border-strategy-balanced/30 text-strategy-balanced bg-strategy-balanced/10" },
  growth: { label: "High Growth", icon: Rocket, className: "border-strategy-growth/30 text-strategy-growth bg-strategy-growth/10" },
};

type StrategyBadgeProps = {
  type: StrategyType;
  className?: string;
};

export function StrategyBadge({ type, className }: StrategyBadgeProps) {
  const { label, icon: Icon, className: colorClass } = config[type];
  return (
    <Badge variant="outline" className={cn("gap-1.5", colorClass, className)}>
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {label}
    </Badge>
  );
}
