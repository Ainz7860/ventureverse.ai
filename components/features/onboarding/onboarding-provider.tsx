"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { OnboardingData } from "@/lib/onboarding/schema";
import { loadOnboarding, saveOnboarding } from "@/lib/onboarding/storage";
import { ONBOARDING_STEPS, type OnboardingStepId } from "@/lib/onboarding/constants";

type OnboardingContextValue = {
  data: OnboardingData;
  update: (patch: Partial<OnboardingData>) => void;
  stepIndex: number;
  totalSteps: number;
  currentStepId: OnboardingStepId;
  getStepPath: (id: OnboardingStepId) => string;
  getPrevPath: () => string | null;
  getNextPath: () => string | null;
  hydrated: boolean;
};

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

export function OnboardingProvider({
  children,
  stepId,
}: {
  children: React.ReactNode;
  stepId: OnboardingStepId;
}) {
  const [data, setData] = useState<OnboardingData>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setData(loadOnboarding());
    setHydrated(true);
  }, []);

  const update = useCallback((patch: Partial<OnboardingData>) => {
    setData((prev) => {
      const next = { ...prev, ...patch };
      saveOnboarding(patch);
      return next;
    });
  }, []);

  const stepIndex = ONBOARDING_STEPS.findIndex((s) => s.id === stepId);
  const value = useMemo(
    () => ({
      data,
      update,
      stepIndex,
      totalSteps: ONBOARDING_STEPS.length,
      currentStepId: stepId,
      getStepPath: (id: OnboardingStepId) => ONBOARDING_STEPS.find((s) => s.id === id)?.path ?? "/onboarding/welcome",
      getPrevPath: () => (stepIndex > 0 ? ONBOARDING_STEPS[stepIndex - 1].path : null),
      getNextPath: () =>
        stepIndex < ONBOARDING_STEPS.length - 1 ? ONBOARDING_STEPS[stepIndex + 1].path : null,
      hydrated,
    }),
    [data, update, stepIndex, stepId, hydrated],
  );

  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>;
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext);
  if (!ctx) throw new Error("useOnboarding must be used within OnboardingProvider");
  return ctx;
}
