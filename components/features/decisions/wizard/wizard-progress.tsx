"use client";

import { Progress } from "@/components/design-system/ui/progress";
import { motion } from "framer-motion";

type WizardProgressProps = {
  currentStep: number;
  totalSteps: number;
  title: string;
  description: string;
};

export function WizardProgress({ currentStep, totalSteps, title, description }: WizardProgressProps) {
  const progressValue = ((currentStep - 1) / (totalSteps - 1)) * 100;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
          <p className="text-muted-foreground">{description}</p>
        </div>
        <div className="text-right">
          <span className="font-medium">Step {currentStep}</span>
          <span className="text-muted-foreground"> of {totalSteps}</span>
        </div>
      </div>
      
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-secondary">
        <motion.div
          className="absolute inset-y-0 left-0 bg-primary"
          initial={{ width: 0 }}
          animate={{ width: `${progressValue}%` }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}
