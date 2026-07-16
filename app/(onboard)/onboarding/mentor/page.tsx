import { OnboardingPage } from "@/components/features/onboarding/onboarding-page";
import { MentorStep } from "@/components/features/onboarding/steps/mentor-step";

export default function Page() {
  return (
    <OnboardingPage stepId="mentor">
      <MentorStep />
    </OnboardingPage>
  );
}
