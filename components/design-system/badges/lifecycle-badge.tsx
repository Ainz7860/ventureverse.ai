import { cn } from "@/lib/utils";
import { Badge } from "@/components/design-system/ui/badge";
import type { LifecycleState } from "@/lib/design-system/types";

const labels: Record<LifecycleState, string> = {
  suggested: "Suggested",
  in_progress: "In Progress",
  simulated: "Simulated",
  decided: "Decided",
  outcome_pending: "Outcome Pending",
  outcome_logged: "Outcome Logged",
  archived: "Archived",
};

const variants: Record<LifecycleState, "default" | "secondary" | "success" | "warning" | "outline"> = {
  suggested: "outline",
  in_progress: "default",
  simulated: "secondary",
  decided: "success",
  outcome_pending: "warning",
  outcome_logged: "success",
  archived: "secondary",
};

type LifecycleBadgeProps = {
  state: LifecycleState;
  className?: string;
};

export function LifecycleBadge({ state, className }: LifecycleBadgeProps) {
  return (
    <Badge variant={variants[state]} className={className}>
      <span className="sr-only">Status: </span>
      {labels[state]}
    </Badge>
  );
}
