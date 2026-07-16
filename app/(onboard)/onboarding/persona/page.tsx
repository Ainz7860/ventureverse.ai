import { OnboardingPage } from "@/components/features/onboarding/onboarding-page";
import { PersonaStep } from "@/components/features/onboarding/steps/persona-step";

export default function Page() {
  return (
    <OnboardingPage stepId="persona">
      <PersonaStep />
    </OnboardingPage>
  );
}
