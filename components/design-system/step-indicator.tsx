import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type StepItem = {
  id: string;
  label: string;
  completed?: boolean;
  current?: boolean;
};

type StepIndicatorProps = {
  steps: StepItem[];
  className?: string;
  orientation?: "horizontal" | "vertical";
};

export function StepIndicator({ steps, className, orientation = "horizontal" }: StepIndicatorProps) {
  return (
    <nav aria-label="Progress" className={className}>
      <ol
        className={cn(
          "flex gap-2",
          orientation === "vertical" ? "flex-col" : "flex-row flex-wrap items-center",
        )}
      >
        {steps.map((step, i) => (
          <li key={step.id} className="flex items-center gap-2">
            <span
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-full border text-caption font-medium transition-colors",
                step.completed
                  ? "border-primary bg-primary text-primary-foreground"
                  : step.current
                    ? "border-primary text-primary"
                    : "border-muted-foreground/30 text-muted-foreground",
              )}
              aria-current={step.current ? "step" : undefined}
            >
              {step.completed ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : i + 1}
            </span>
            <span
              className={cn(
                "text-caption",
                step.current ? "font-medium text-foreground" : "text-muted-foreground",
              )}
            >
              {step.label}
            </span>
            {orientation === "horizontal" && i < steps.length - 1 ? (
              <span className="mx-1 hidden h-px w-6 bg-border sm:block" aria-hidden="true" />
            ) : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}
