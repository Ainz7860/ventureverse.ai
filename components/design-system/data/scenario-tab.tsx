"use client";

import { cn } from "@/lib/utils";

type ScenarioTabProps = {
  scenarios: { id: string; label: string }[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
};

export function ScenarioTab({ scenarios, activeId, onChange, className }: ScenarioTabProps) {
  return (
    <div
      role="tablist"
      aria-label="Scenarios"
      className={cn("flex gap-1 overflow-x-auto rounded-md bg-muted p-1", className)}
    >
      {scenarios.map((s) => {
        const active = s.id === activeId;
        return (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={active}
            className={cn(
              "whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              active ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
            )}
            onClick={() => onChange(s.id)}
          >
            {s.label}
          </button>
        );
      })}
    </div>
  );
}
