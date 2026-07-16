"use client";

import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { GraduationCap, Lightbulb, Rocket, Store } from "lucide-react";
import { OnboardingShell } from "@/components/features/onboarding/onboarding-shell";
import { useOnboarding } from "@/components/features/onboarding/onboarding-provider";
import { PERSONAS } from "@/lib/onboarding/constants";
import { personaSchema, type PersonaForm } from "@/lib/onboarding/schema";
import { cn } from "@/lib/utils";

const icons = { GraduationCap, Lightbulb, Rocket, Store };

export function PersonaStep() {
  const router = useRouter();
  const { data, update } = useOnboarding();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<PersonaForm>({
    resolver: zodResolver(personaSchema),
    defaultValues: { persona: data.persona as PersonaForm["persona"] },
  });

  const onSubmit = (values: PersonaForm) => {
    update({ persona: values.persona });
    router.push("/onboarding/stage");
  };

  return (
    <OnboardingShell
      stepKey="persona"
      title="Which best describes you?"
      subtitle="We'll tailor guidance, examples, and pace to your situation."
      why="The same decision needs different framing for a student vs. a business owner."
      onNext={handleSubmit(onSubmit)}
      nextDisabled={false}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <Controller
          name="persona"
          control={control}
          render={({ field }) => (
            <div className="grid gap-3" role="radiogroup" aria-label="Select your persona">
              {PERSONAS.map((p) => {
                const Icon = icons[p.icon];
                const selected = field.value === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => field.onChange(p.id)}
                    className={cn(
                      "flex w-full items-start gap-4 rounded-lg border p-4 text-left transition-all hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      selected ? "border-2 border-primary bg-primary/5" : "border-border bg-card",
                    )}
                  >
                    <Icon className="mt-0.5 h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
                    <span>
                      <span className="block text-sm font-semibold">{p.title}</span>
                      <span className="mt-1 block text-body-sm text-muted-foreground">{p.description}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        />
        {errors.persona ? (
          <p className="text-sm text-destructive" role="alert">
            {errors.persona.message}
          </p>
        ) : null}
      </form>
    </OnboardingShell>
  );
}
