"use client";

import { useFormContext } from "react-hook-form";
import * as Icons from "lucide-react";
import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import { DECISION_TYPES, type DecisionWizardFormValues } from "./schema";
import { cn } from "@/lib/utils";

export function Step1Type() {
  const { watch, setValue, formState: { errors } } = useFormContext<DecisionWizardFormValues>();
  const selectedType = watch("type");

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {DECISION_TYPES.map((type) => {
          const Icon = Icons[type.icon as keyof typeof Icons] as React.ElementType;
          const isSelected = selectedType === type.id;
          
          return (
            <SurfaceCard
              key={type.id}
              title={type.label}
              onClick={() => setValue("type", type.id, { shouldValidate: true })}
              className={cn(
                "cursor-pointer transition-all duration-200 border-2",
                isSelected 
                  ? "border-primary bg-primary/5 shadow-sm" 
                  : "border-transparent hover:border-primary/30"
              )}
            >
              <div className={cn(
                "flex h-10 w-10 mb-4 items-center justify-center rounded-xl",
                isSelected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              )}>
                {Icon ? <Icon className="h-5 w-5" /> : null}
              </div>
              <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                {type.description}
              </p>
            </SurfaceCard>
          );
        })}
      </div>
      
      {errors.type?.message && (
        <p className="text-sm font-medium text-destructive mt-4">{errors.type.message}</p>
      )}
    </div>
  );
}
