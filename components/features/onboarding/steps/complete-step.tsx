"use client";

import { useRouter } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { OnboardingShell } from "@/components/features/onboarding/onboarding-shell";
import { useOnboarding } from "@/components/features/onboarding/onboarding-provider";
import { SuccessState } from "@/components/design-system/feedback/success-state";

export function CompleteStep() {
  const router = useRouter();
  const { update } = useOnboarding();

  const handleEnter = () => {
    update({ completedAt: new Date().toISOString() });
    router.push("/");
  };

  return (
    <OnboardingShell
      stepKey="complete"
      title="Welcome aboard"
      subtitle="Your Command Center is ready."
      why="You've completed setup — now the real learning begins through decisions."
      hideNext
      hideBack
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
        <SuccessState
          title="You're ready to make smarter decisions"
          description="Start with your mentor's suggestion, or browse decision types anytime."
          actionLabel="Enter VentureVerse"
          onAction={handleEnter}
        />
        <div className="mt-6 flex items-center justify-center gap-2 text-caption text-muted-foreground">
          <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
          <span>Progress saved locally on this device</span>
        </div>
      </motion.div>
    </OnboardingShell>
  );
}
