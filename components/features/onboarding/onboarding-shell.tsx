"use client";

import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { APP_NAME } from "@/lib/constants";
import { useOnboarding } from "@/components/features/onboarding/onboarding-provider";
import { Button } from "@/components/design-system/ui/button";
import { Progress } from "@/components/design-system/ui/progress";
import { FlowLayout } from "@/components/design-system/layout/page-layout";

type OnboardingShellProps = {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  why: string;
  nextLabel?: string;
  onNext?: () => void;
  nextDisabled?: boolean;
  nextLoading?: boolean;
  hideBack?: boolean;
  hideNext?: boolean;
  stepKey: string;
};

export function OnboardingShell({
  children,
  title,
  subtitle,
  why,
  nextLabel = "Continue",
  onNext,
  nextDisabled,
  nextLoading,
  hideBack,
  hideNext,
  stepKey,
}: OnboardingShellProps) {
  const router = useRouter();
  const { stepIndex, totalSteps, getPrevPath, getNextPath, hydrated } = useOnboarding();
  const progress = ((stepIndex + 1) / totalSteps) * 100;

  const handleNext = () => {
    if (onNext) {
      onNext();
      return;
    }
    const next = getNextPath();
    if (next) router.push(next);
  };

  const handleBack = () => {
    const prev = getPrevPath();
    if (prev) router.push(prev);
  };

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-pulse rounded-full bg-muted" aria-label="Loading" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b border-border px-4 py-4 md:px-8">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-4">
          <span className="text-sm font-semibold">{APP_NAME}</span>
          <span className="text-caption text-muted-foreground">
            Step {stepIndex + 1} of {totalSteps}
          </span>
        </div>
        <div className="mx-auto mt-3 max-w-2xl">
          <Progress value={progress} className="h-1" aria-label={`Onboarding progress ${Math.round(progress)} percent`} />
        </div>
      </header>

      <main className="flex flex-1 flex-col px-4 py-6 md:px-8">
        <FlowLayout
          className="mx-auto w-full max-w-2xl"
          footer={
            <div className="flex gap-3">
              {!hideBack && stepIndex > 0 ? (
                <Button type="button" variant="secondary" onClick={handleBack} className="flex-1 sm:flex-none">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back
                </Button>
              ) : (
                <div className="flex-1 sm:hidden" />
              )}
              {!hideNext ? (
                <Button
                  type="button"
                  onClick={handleNext}
                  disabled={nextDisabled}
                  loading={nextLoading}
                  className="flex-1 sm:ml-auto sm:flex-none"
                >
                  {nextLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              ) : null}
            </div>
          }
        >
          <div className="mb-6 space-y-2">
            <p className="text-overline text-muted-foreground">What am I doing?</p>
            <h1 className="text-h1 font-semibold">{title}</h1>
            <p className="text-body text-muted-foreground">{subtitle}</p>
            <p className="rounded-md border border-border bg-muted/50 px-3 py-2 text-body-sm text-muted-foreground">
              <span className="font-medium text-foreground">Why this matters: </span>
              {why}
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={stepKey}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0, 0, 0.2, 1] }}
            >
              {children}
            </motion.div>
          </AnimatePresence>

          <p className="mt-6 text-caption text-muted-foreground">
            <span className="font-medium text-foreground">What happens next: </span>
            {stepIndex < totalSteps - 2
              ? "One more step closer to your personalized workspace."
              : stepIndex === totalSteps - 2
                ? "Review your setup, then enter VentureVerse."
                : "You'll land in your Command Center ready to make your first decision."}
          </p>
        </FlowLayout>
      </main>
    </div>
  );
}
