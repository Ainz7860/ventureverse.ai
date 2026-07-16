"use client";

import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { OnboardingShell } from "@/components/features/onboarding/onboarding-shell";
import { useOnboarding } from "@/components/features/onboarding/onboarding-provider";
import { GOALS } from "@/lib/onboarding/constants";
import { goalsSchema, type GoalsForm } from "@/lib/onboarding/schema";
import { Checkbox } from "@/components/design-system/ui/checkbox";
import { cn } from "@/lib/utils";

export function GoalsStep() {
  const router = useRouter();
  const { data, update } = useOnboarding();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<GoalsForm>({
    resolver: zodResolver(goalsSchema),
    defaultValues: { goals: data.goals ?? [] },
  });

  const onSubmit = (values: GoalsForm) => {
    update({ goals: values.goals });
    router.push("/onboarding/experience");
  };

  return (
    <OnboardingShell
      stepKey="goals"
      title="What do you want from VentureVerse?"
      subtitle="Pick everything that applies — we'll prioritize your first experience."
      why="Your goals shape which decisions and simulations we suggest first."
      onNext={handleSubmit(onSubmit)}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <Controller
          name="goals"
          control={control}
          render={({ field }) => (
            <div className="grid gap-3">
              {GOALS.map((g) => {
                const checked = field.value?.includes(g.id);
                return (
                  <label
                    key={g.id}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition-colors hover:bg-muted/50",
                      checked && "border-primary bg-primary/5",
                    )}
                  >
                    <Checkbox
                      checked={checked}
                      onCheckedChange={(v) => {
                        const next = v
                          ? [...(field.value ?? []), g.id]
                          : (field.value ?? []).filter((id) => id !== g.id);
                        field.onChange(next);
                      }}
                      aria-label={g.label}
                    />
                    <span className="text-sm font-medium">{g.label}</span>
                  </label>
                );
              })}
            </div>
          )}
        />
        {errors.goals ? (
          <p className="text-sm text-destructive" role="alert">
            {errors.goals.message}
          </p>
        ) : null}
      </form>
    </OnboardingShell>
  );
}
