"use client";

import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { OnboardingShell } from "@/components/features/onboarding/onboarding-shell";
import { useOnboarding } from "@/components/features/onboarding/onboarding-provider";
import { BUSINESS_TYPES, TOP_CONCERNS, TIME_OPTIONS, BUDGET_OPTIONS } from "@/lib/onboarding/constants";
import { profileSchema, type ProfileForm } from "@/lib/onboarding/schema";
import { Input } from "@/components/design-system/ui/input";
import { Label } from "@/components/design-system/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/design-system/ui/select";
import { GlossaryTooltip } from "@/components/design-system/ai/glossary-tooltip";

export function ProfileStep() {
  const router = useRouter();
  const { data, update } = useOnboarding();
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      businessName: data.businessName ?? "",
      businessType: data.businessType ?? "",
      topConcern: data.topConcern ?? "",
      timeBudget: data.timeBudget ?? "",
      budgetLevel: data.budgetLevel ?? "",
    },
  });

  const onSubmit = (values: ProfileForm) => {
    update(values);
    router.push("/onboarding/goals");
  };

  return (
    <OnboardingShell
      stepKey="profile"
      title="Tell us about your business"
      subtitle="Rough answers are fine — estimates work perfectly."
      why="Recommendations only feel relevant when they match your real constraints."
      onNext={handleSubmit(onSubmit)}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="businessName">Business or project name (optional)</Label>
          <Input id="businessName" placeholder="e.g. GreenLeaf Café" {...register("businessName")} />
        </div>

        <div className="space-y-2">
          <Label>
            Business type{" "}
            <GlossaryTooltip term="Business type" definition="The category of product or service you offer." />
          </Label>
          <Controller
            name="businessType"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger error={!!errors.businessType}>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {BUSINESS_TYPES.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.businessType ? <p className="text-sm text-destructive">{errors.businessType.message}</p> : null}
        </div>

        <div className="space-y-2">
          <Label>Top concern right now</Label>
          <Controller
            name="topConcern"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger error={!!errors.topConcern}>
                  <SelectValue placeholder="What matters most?" />
                </SelectTrigger>
                <SelectContent>
                  {TOP_CONCERNS.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.topConcern ? <p className="text-sm text-destructive">{errors.topConcern.message}</p> : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Time available</Label>
            <Controller
              name="timeBudget"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger error={!!errors.timeBudget}>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {TIME_OPTIONS.map((o) => (
                      <SelectItem key={o} value={o}>
                        {o}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.timeBudget ? <p className="text-sm text-destructive">{errors.timeBudget.message}</p> : null}
          </div>
          <div className="space-y-2">
            <Label>Budget level</Label>
            <Controller
              name="budgetLevel"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger error={!!errors.budgetLevel}>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {BUDGET_OPTIONS.map((o) => (
                      <SelectItem key={o} value={o}>
                        {o}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.budgetLevel ? <p className="text-sm text-destructive">{errors.budgetLevel.message}</p> : null}
          </div>
        </div>
      </form>
    </OnboardingShell>
  );
}
