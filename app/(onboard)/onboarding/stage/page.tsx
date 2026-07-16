import { OnboardingPage } from "@/components/features/onboarding/onboarding-page";
import { StageStep } from "@/components/features/onboarding/steps/stage-step";

export default function Page() {
  return (
    <OnboardingPage stepId="stage">
      <StageStep />
    </OnboardingPage>
  );
}
