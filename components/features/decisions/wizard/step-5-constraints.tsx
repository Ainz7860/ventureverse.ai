"use client";

import { useFormContext } from "react-hook-form";
import { Label } from "@/components/design-system/ui/label";
import { Input } from "@/components/design-system/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/design-system/ui/radio-group";
import type { DecisionWizardFormValues } from "./schema";

export function Step5Constraints() {
  const { register, watch, setValue, formState: { errors } } = useFormContext<DecisionWizardFormValues>();
  const riskTolerance = watch("constraints.riskTolerance");

  return (
    <div className="space-y-8">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="time">Time Constraint (Required) <span className="text-destructive">*</span></Label>
          <Input 
            id="time" 
            placeholder="e.g. Needs to launch by Q3, or 3 months" 
            {...register("constraints.time")}
            error={!!errors.constraints?.time}
          />
          {errors.constraints?.time && (
            <p className="text-xs font-medium text-destructive">{errors.constraints.time.message}</p>
          )}
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="budget">Budget Constraint (Optional)</Label>
          <Input 
            id="budget" 
            placeholder="e.g. Under $50k" 
            {...register("constraints.budget")}
          />
        </div>
        
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="resources">Resource Constraints (Optional)</Label>
          <Input 
            id="resources" 
            placeholder="e.g. Only 2 engineers available, no marketing budget" 
            {...register("constraints.resources")}
          />
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-1">
          <Label className="text-base">Risk Tolerance</Label>
          <p className="text-sm text-muted-foreground">How much risk are you willing to accept for this decision?</p>
        </div>
        
        <RadioGroup 
          value={riskTolerance} 
          onValueChange={(val) => setValue("constraints.riskTolerance", val as any)}
          className="grid gap-3 sm:grid-cols-3"
        >
          <div className="flex items-center space-x-2 rounded-lg border p-4 hover:bg-muted/50 transition-colors">
            <RadioGroupItem value="low" id="r-low" />
            <Label htmlFor="r-low" className="flex-1 cursor-pointer font-normal">Low Risk (Conservative)</Label>
          </div>
          <div className="flex items-center space-x-2 rounded-lg border p-4 hover:bg-muted/50 transition-colors">
            <RadioGroupItem value="medium" id="r-med" />
            <Label htmlFor="r-med" className="flex-1 cursor-pointer font-normal">Medium (Balanced)</Label>
          </div>
          <div className="flex items-center space-x-2 rounded-lg border p-4 hover:bg-muted/50 transition-colors">
            <RadioGroupItem value="high" id="r-high" />
            <Label htmlFor="r-high" className="flex-1 cursor-pointer font-normal">High Risk (Aggressive)</Label>
          </div>
        </RadioGroup>
      </div>
    </div>
  );
}
