"use client";

import { useFormContext } from "react-hook-form";
import { Label } from "@/components/design-system/ui/label";
import { Textarea } from "@/components/design-system/ui/textarea";
import type { DecisionWizardFormValues } from "./schema";

export function Step3Situation() {
  const { register, watch, formState: { errors } } = useFormContext<DecisionWizardFormValues>();
  const situation = watch("situation") || "";

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Label htmlFor="situation" className="text-base font-semibold">
          What is the current situation?
        </Label>
        <p className="text-sm text-muted-foreground">
          Describe the problem, the context, and why a decision needs to be made now. The more detail you provide, the better the AI can assist you.
        </p>
      </div>

      <div className="space-y-2">
        <Textarea
          id="situation"
          placeholder="e.g. Our main competitor just lowered their prices by 15%. We are losing some price-sensitive customers, but our premium customers are staying. We need to decide if we should match their pricing, introduce a lower tier, or hold steady."
          className="min-h-[200px] resize-y rounded-xl p-4 text-base leading-relaxed"
          {...register("situation")}
          error={!!errors.situation}
        />
        
        <div className="flex justify-between items-center text-xs">
          <span className={errors.situation ? "text-destructive font-medium" : "text-muted-foreground"}>
            {errors.situation?.message || "Provide as much context as possible."}
          </span>
          <span className={situation.length < 20 ? "text-warning" : "text-success"}>
            {situation.length} characters
          </span>
        </div>
      </div>
    </div>
  );
}
