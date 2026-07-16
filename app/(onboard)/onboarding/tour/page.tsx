import { OnboardingPage } from "@/components/features/onboarding/onboarding-page";
import { TourStep } from "@/components/features/onboarding/steps/tour-step";

export default function Page() {
  return (
    <OnboardingPage stepId="tour">
      <TourStep />
    </OnboardingPage>
  );
}
