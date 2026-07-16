import { Gauge } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/design-system/ui/badge";
import type { ConfidenceLevel } from "@/lib/design-system/types";

const config: Record<ConfidenceLevel, { label: string; variant: "success" | "warning" | "secondary"; min: number }> = {
  high: { label: "High confidence", variant: "success", min: 75 },
  medium: { label: "Medium confidence", variant: "warning", min: 45 },
  low: { label: "Low confidence", variant: "secondary", min: 0 },
};

export function getConfidenceLevel(score: number): ConfidenceLevel {
  if (score >= 75) return "high";
  if (score >= 45) return "medium";
  return "low";
}

type ConfidenceBadgeProps = {
  score: number;
  className?: string;
  showScore?: boolean;
};

export function ConfidenceBadge({ score, className, showScore = true }: ConfidenceBadgeProps) {
  const level = getConfidenceLevel(score);
  const { label, variant } = config[level];

  return (
    <Badge variant={variant} className={cn("gap-1.5", className)} role="status" aria-label={`${label}, ${score} percent`}>
      <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{label}</span>
      {showScore ? <span className="font-semibold">{score}%</span> : null}
    </Badge>
  );
}
