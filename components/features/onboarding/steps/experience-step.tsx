"use client";

import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { OnboardingShell } from "@/components/features/onboarding/onboarding-shell";
import { useOnboarding } from "@/components/features/onboarding/onboarding-provider";
import { EXPERIENCE_LEVELS } from "@/lib/onboarding/constants";
import { experienceSchema, type ExperienceForm } from "@/lib/onboarding/schema";
import { cn } from "@/lib/utils";

export function ExperienceStep() {
  const router = useRouter();
  const { data, update } = useOnboarding();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ExperienceForm>({
    resolver: zodResolver(experienceSchema),
    defaultValues: { experienceLevel: data.experienceLevel as ExperienceForm["experienceLevel"] },
  });

  const onSubmit = (values: ExperienceForm) => {
    update({ experienceLevel: values.experienceLevel });
    router.push("/onboarding/tour");
  };

  return (
    <OnboardingShell
      stepKey="experience"
      title="How familiar are you with business?"
      subtitle="No wrong answers — we adjust complexity to match you."
      why="Beginners get more guidance; experienced users get faster, denser flows."
      onNext={handleSubmit(onSubmit)}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <Controller
          name="experienceLevel"
          control={control}
          render={({ field }) => (
            <div className="grid gap-3" role="radiogroup" aria-label="Experience level">
              {EXPERIENCE_LEVELS.map((lvl) => {
                const selected = field.value === lvl.id;
                return (
                  <button
                    key={lvl.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => field.onChange(lvl.id)}
                    className={cn(
                      "w-full rounded-lg border p-4 text-left transition-all hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      selected ? "border-2 border-primary bg-primary/5" : "border-border bg-card",
                    )}
                  >
                    <span className="block text-sm font-semibold">{lvl.label}</span>
                    <span className="mt-1 block text-body-sm text-muted-foreground">{lvl.description}</span>
                  </button>
                );
              })}
            </div>
          )}
        />
        {errors.experienceLevel ? (
          <p className="text-sm text-destructive" role="alert">
            {errors.experienceLevel.message}
          </p>
        ) : null}
      </form>
    </OnboardingShell>
  );
}
