import { OnboardingPage } from "@/components/features/onboarding/onboarding-page";
import { GoalsStep } from "@/components/features/onboarding/steps/goals-step";

export default function Page() {
  return (
    <OnboardingPage stepId="goals">
      <GoalsStep />
    </OnboardingPage>
  );
}
