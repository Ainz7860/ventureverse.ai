"use client";

import { useRouter } from "next/navigation";
import { OnboardingShell } from "@/components/features/onboarding/onboarding-shell";
import { MentorCard } from "@/components/design-system/cards/mentor-card";
import { MOCK_MENTOR } from "@/lib/onboarding/constants";
import { AIResponseBlock } from "@/components/design-system/ai/ai-response-block";

export function MentorStep() {
  const router = useRouter();

  return (
    <OnboardingShell
      stepKey="mentor"
      title="Meet your AI mentor"
      subtitle="Proactive guidance — not a passive chatbot waiting for questions."
      why="A mentor suggests what to do next so you never stare at a blank screen."
      nextLabel="Almost done"
      onNext={() => router.push("/onboarding/summary")}
    >
      <div className="space-y-4">
        <MentorCard
          title={MOCK_MENTOR.title}
          subtitle={MOCK_MENTOR.subtitle}
          ctaLabel={MOCK_MENTOR.ctaLabel}
          onWhy={() => {}}
        />
        <AIResponseBlock
          title="Why this suggestion?"
          footer="Decision support only — not professional legal, tax, or financial advice."
        >
          <p className="text-body-sm text-muted-foreground">
            Based on your goals and beginner-friendly experience level, Idea Validation is the safest
            first decision. It teaches core skills without requiring revenue data.
          </p>
          <ul className="mt-3 space-y-1 text-body-sm text-muted-foreground">
            <li>• Confidence score shown on every recommendation</li>
            <li>• Three strategies: Low Risk, Balanced, High Growth</li>
            <li>• Simulate outcomes before you act</li>
          </ul>
        </AIResponseBlock>
      </div>
    </OnboardingShell>
  );
}
