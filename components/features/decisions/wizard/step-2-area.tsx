"use client";

import { useFormContext } from "react-hook-form";
import { BUSINESS_AREAS, type DecisionWizardFormValues } from "./schema";
import { cn } from "@/lib/utils";

export function Step2Area() {
  const { watch, setValue, formState: { errors } } = useFormContext<DecisionWizardFormValues>();
  const selectedArea = watch("area");

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {BUSINESS_AREAS.map((area) => {
          const isSelected = selectedArea === area;
          
          return (
            <button
              key={area}
              type="button"
              onClick={() => setValue("area", area, { shouldValidate: true })}
              className={cn(
                "flex items-center justify-center rounded-xl border-2 px-4 py-6 transition-all duration-200 text-sm font-medium",
                isSelected 
                  ? "border-primary bg-primary/10 text-primary shadow-sm" 
                  : "border-border hover:border-primary/30 hover:bg-muted/50 text-muted-foreground hover:text-foreground"
              )}
            >
              {area}
            </button>
          );
        })}
      </div>
      
      {errors.area?.message && (
        <p className="text-sm font-medium text-destructive mt-4">{errors.area.message}</p>
      )}
    </div>
  );
}
