"use client";

import { useRouter } from "next/navigation";
import { Sparkles } from "lucide-react";
import { OnboardingShell } from "@/components/features/onboarding/onboarding-shell";

export function WelcomeStep() {
  const router = useRouter();

  return (
    <OnboardingShell
      stepKey="welcome"
      title="Welcome to VentureVerse AI"
      subtitle="Your interactive business decision studio — no MBA required."
      why="Starting here means we can guide you in plain language, at your pace, without assumptions."
      hideBack
      nextLabel="Let's begin"
      onNext={() => router.push("/onboarding/persona")}
    >
      <div className="rounded-xl border bg-card p-6 shadow-sm">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
          <Sparkles className="h-6 w-6 text-primary" aria-hidden="true" />
        </div>
        <ul className="space-y-3 text-body-sm text-muted-foreground">
          <li>• Make business decisions with confidence — not guesswork</li>
          <li>• Explore outcomes safely before acting in real life</li>
          <li>• Learn by doing, with an AI mentor beside you</li>
        </ul>
        <p className="mt-4 text-caption text-muted-foreground">Takes about 5 minutes. You can go back anytime.</p>
      </div>
    </OnboardingShell>
  );
}
