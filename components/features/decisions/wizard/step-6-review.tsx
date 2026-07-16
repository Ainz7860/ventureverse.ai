"use client";

import { useFormContext } from "react-hook-form";
import { Check, Edit2 } from "lucide-react";
import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import { Button } from "@/components/design-system/ui/button";
import { DECISION_TYPES, type DecisionWizardFormValues } from "./schema";

type Step6ReviewProps = {
  setStep: (step: number) => void;
};

export function Step6Review({ setStep }: Step6ReviewProps) {
  const { getValues } = useFormContext<DecisionWizardFormValues>();
  const values = getValues();
  
  const typeLabel = DECISION_TYPES.find(t => t.id === values.type)?.label || values.type;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-xl font-semibold">Review your decision</h3>
        <p className="text-sm text-muted-foreground">Make sure everything looks correct before creating your decision workspace.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <SurfaceCard title="Type & Area" className="relative group p-5">
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8"
            onClick={() => setStep(1)}
          >
            <Edit2 className="h-4 w-4" />
          </Button>
          <div className="space-y-3 mt-2">
            <div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Type</p>
              <p className="font-medium">{typeLabel}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Business Area</p>
              <p className="font-medium">{values.area}</p>
            </div>
          </div>
        </SurfaceCard>

        <SurfaceCard title="Situation" className="relative group p-5 sm:col-span-2">
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8"
            onClick={() => setStep(3)}
          >
            <Edit2 className="h-4 w-4" />
          </Button>
          <p className="text-sm text-muted-foreground mt-2 whitespace-pre-wrap leading-relaxed">
            {values.situation}
          </p>
        </SurfaceCard>

        <SurfaceCard title="Goals" className="relative group p-5">
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8"
            onClick={() => setStep(4)}
          >
            <Edit2 className="h-4 w-4" />
          </Button>
          <ul className="mt-3 space-y-2">
            {values.goals?.map(goal => (
              <li key={goal} className="flex items-start gap-2 text-sm">
                <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </SurfaceCard>

        <SurfaceCard title="Constraints" className="relative group p-5">
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8"
            onClick={() => setStep(5)}
          >
            <Edit2 className="h-4 w-4" />
          </Button>
          <div className="space-y-3 mt-2">
            <div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Time</p>
              <p className="font-medium text-sm">{values.constraints?.time}</p>
            </div>
            {values.constraints?.budget && (
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Budget</p>
                <p className="font-medium text-sm">{values.constraints.budget}</p>
              </div>
            )}
            <div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Risk Tolerance</p>
              <p className="font-medium text-sm capitalize">{values.constraints?.riskTolerance}</p>
            </div>
          </div>
        </SurfaceCard>
      </div>
    </div>
  );
}
