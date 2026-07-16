"use client";

import { useRouter } from "next/navigation";
import { OnboardingShell } from "@/components/features/onboarding/onboarding-shell";
import { useOnboarding } from "@/components/features/onboarding/onboarding-provider";
import { PERSONAS, GOALS, EXPERIENCE_LEVELS, STAGES_BY_PERSONA } from "@/lib/onboarding/constants";
import { Badge } from "@/components/design-system/ui/badge";

function labelFor(list: { id: string; label?: string; title?: string }[], id?: string) {
  const item = list.find((x) => x.id === id);
  return item?.label ?? item?.title ?? id ?? "—";
}

export function SummaryStep() {
  const router = useRouter();
  const { data } = useOnboarding();
  const persona = PERSONAS.find((p) => p.id === data.persona);
  const stages = STAGES_BY_PERSONA[data.persona ?? "aspiring"] ?? [];
  const stage = stages.find((s) => s.id === data.stage);
  const experience = EXPERIENCE_LEVELS.find((e) => e.id === data.experienceLevel);
  const goalLabels = (data.goals ?? []).map((id) => labelFor(GOALS, id));

  return (
    <OnboardingShell
      stepKey="summary"
      title="You're all set"
      subtitle="Here's your personalized setup. You can change this anytime in Settings."
      why="Reviewing your profile builds confidence that VentureVerse understands your situation."
      nextLabel="Enter VentureVerse"
      onNext={() => router.push("/onboarding/complete")}
    >
      <dl className="divide-y divide-border rounded-xl border bg-card shadow-sm">
        <SummaryRow label="Persona" value={persona?.title} />
        <SummaryRow label="Stage" value={stage?.label} />
        <SummaryRow label="Business" value={data.businessName || "Not specified"} />
        <SummaryRow label="Type" value={data.businessType} />
        <SummaryRow label="Top concern" value={data.topConcern} />
        <SummaryRow label="Experience" value={experience?.label} />
        <div className="px-5 py-4">
          <dt className="text-caption text-muted-foreground">Goals</dt>
          <dd className="mt-2 flex flex-wrap gap-2">
            {goalLabels.map((g) => (
              <Badge key={g} variant="secondary">
                {g}
              </Badge>
            ))}
          </dd>
        </div>
      </dl>
    </OnboardingShell>
  );
}

function SummaryRow({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:justify-between">
      <dt className="text-caption text-muted-foreground">{label}</dt>
      <dd className="text-sm font-medium">{value ?? "—"}</dd>
    </div>
  );
}
