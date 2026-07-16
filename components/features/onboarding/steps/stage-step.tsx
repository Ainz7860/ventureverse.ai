"use client";

import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { OnboardingShell } from "@/components/features/onboarding/onboarding-shell";
import { useOnboarding } from "@/components/features/onboarding/onboarding-provider";
import { STAGES_BY_PERSONA } from "@/lib/onboarding/constants";
import { stageSchema, type StageForm } from "@/lib/onboarding/schema";
import { cn } from "@/lib/utils";

export function StageStep() {
  const router = useRouter();
  const { data, update } = useOnboarding();
  const stages = STAGES_BY_PERSONA[data.persona ?? "aspiring"] ?? STAGES_BY_PERSONA.aspiring;

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<StageForm>({
    resolver: zodResolver(stageSchema),
    defaultValues: { stage: data.stage },
  });

  const onSubmit = (values: StageForm) => {
    update({ stage: values.stage });
    router.push("/onboarding/profile");
  };

  return (
    <OnboardingShell
      stepKey="stage"
      title="Where are you right now?"
      subtitle="Your stage helps us recommend the right first decisions."
      why="Advice for a pre-launch founder differs from advice for a running business."
      onNext={handleSubmit(onSubmit)}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <Controller
          name="stage"
          control={control}
          render={({ field }) => (
            <div className="grid gap-3" role="radiogroup" aria-label="Select your business stage">
              {stages.map((s) => {
                const selected = field.value === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => field.onChange(s.id)}
                    className={cn(
                      "w-full rounded-lg border p-4 text-left transition-all hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      selected ? "border-2 border-primary bg-primary/5" : "border-border bg-card",
                    )}
                  >
                    <span className="block text-sm font-semibold">{s.label}</span>
                    <span className="mt-1 block text-body-sm text-muted-foreground">{s.description}</span>
                  </button>
                );
              })}
            </div>
          )}
        />
        {errors.stage ? (
          <p className="text-sm text-destructive" role="alert">
            {errors.stage.message}
          </p>
        ) : null}
      </form>
    </OnboardingShell>
  );
}
