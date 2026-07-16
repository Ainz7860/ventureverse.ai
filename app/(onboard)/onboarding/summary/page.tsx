import { OnboardingPage } from "@/components/features/onboarding/onboarding-page";
import { SummaryStep } from "@/components/features/onboarding/steps/summary-step";

export default function Page() {
  return (
    <OnboardingPage stepId="summary">
      <SummaryStep />
    </OnboardingPage>
  );
}
