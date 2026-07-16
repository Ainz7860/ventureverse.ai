"use client";

import { useState, useEffect } from "react";
import { loadOnboarding } from "@/lib/onboarding/storage";
import type { OnboardingData } from "@/lib/onboarding/schema";

export function useOnboarding() {
  const [data, setData] = useState<OnboardingData>({});
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const onboarding = loadOnboarding();
    setData(onboarding);
    setIsLoaded(true);
  }, []);

  return { data, isLoaded };
}
