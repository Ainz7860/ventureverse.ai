export type ConfidenceLevel = "high" | "medium" | "low";

export type StrategyType = "low_risk" | "balanced" | "high_growth";

export type LifecycleState =
  | "suggested"
  | "in_progress"
  | "simulated"
  | "decided"
  | "outcome_pending"
  | "outcome_logged"
  | "archived";

export type BadgeVariant = "default" | "secondary" | "success" | "warning" | "destructive" | "outline";

export type AlertVariant = "default" | "info" | "success" | "warning" | "destructive";
