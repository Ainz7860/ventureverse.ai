"use client";

import { OnboardingProvider } from "@/components/features/onboarding/onboarding-provider";
import type { OnboardingStepId } from "@/lib/onboarding/constants";

export function OnboardingPage({ stepId, children }: { stepId: OnboardingStepId; children: React.ReactNode }) {
  return <OnboardingProvider stepId={stepId}>{children}</OnboardingProvider>;
}
