import { OnboardingPage } from "@/components/features/onboarding/onboarding-page";
import { ExperienceStep } from "@/components/features/onboarding/steps/experience-step";

export default function Page() {
  return (
    <OnboardingPage stepId="experience">
      <ExperienceStep />
    </OnboardingPage>
  );
}
