import { OnboardingPage } from "@/components/features/onboarding/onboarding-page";
import { WelcomeStep } from "@/components/features/onboarding/steps/welcome-step";

export default function Page() {
  return (
    <OnboardingPage stepId="welcome">
      <WelcomeStep />
    </OnboardingPage>
  );
}
