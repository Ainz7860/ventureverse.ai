"use client";

import { useFormContext } from "react-hook-form";
import { Checkbox } from "@/components/design-system/ui/checkbox";
import { Label } from "@/components/design-system/ui/label";
import { COMMON_GOALS, type DecisionWizardFormValues } from "./schema";
import { cn } from "@/lib/utils";

export function Step4Goals() {
  const { watch, setValue, formState: { errors } } = useFormContext<DecisionWizardFormValues>();
  const selectedGoals = watch("goals") || [];

  const toggleGoal = (goal: string) => {
    const current = new Set(selectedGoals);
    if (current.has(goal)) {
      current.delete(goal);
    } else {
      current.add(goal);
    }
    setValue("goals", Array.from(current), { shouldValidate: true });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h3 className="text-base font-semibold">What are you trying to achieve?</h3>
        <p className="text-sm text-muted-foreground">Select all goals that apply to this decision.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {COMMON_GOALS.map((goal) => {
          const isSelected = selectedGoals.includes(goal);
          
          return (
            <label
              key={goal}
              className={cn(
                "flex cursor-pointer items-start gap-3 rounded-xl border-2 p-4 transition-all duration-200",
                isSelected
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-transparent bg-card hover:bg-muted/50 hover:border-primary/20"
              )}
            >
              <Checkbox
                checked={isSelected}
                onCheckedChange={() => toggleGoal(goal)}
                className="mt-0.5 h-5 w-5 rounded-md"
              />
              <span className={cn(
                "text-sm font-medium leading-none mt-1",
                isSelected ? "text-primary" : "text-foreground"
              )}>
                {goal}
              </span>
            </label>
          );
        })}
      </div>

      {errors.goals?.message && (
        <p className="text-sm font-medium text-destructive mt-4">{errors.goals.message}</p>
      )}
    </div>
  );
}
