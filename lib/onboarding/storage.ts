import type { OnboardingData } from "@/lib/onboarding/schema";

const STORAGE_KEY = "ventureverse-onboarding";

export function loadOnboarding(): OnboardingData {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as OnboardingData) : {};
  } catch {
    return {};
  }
}

export function saveOnboarding(data: Partial<OnboardingData>): OnboardingData {
  const current = loadOnboarding();
  const next = { ...current, ...data };
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  return next;
}

export function clearOnboarding(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY);
  }
}

export function isOnboardingComplete(): boolean {
  return !!loadOnboarding().completedAt;
}
