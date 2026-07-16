import { OnboardingPage } from "@/components/features/onboarding/onboarding-page";
import { CompleteStep } from "@/components/features/onboarding/steps/complete-step";

export default function Page() {
  return (
    <OnboardingPage stepId="complete">
      <CompleteStep />
    </OnboardingPage>
  );
}
