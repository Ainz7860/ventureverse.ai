import { OnboardingPage } from "@/components/features/onboarding/onboarding-page";
import { ProfileStep } from "@/components/features/onboarding/steps/profile-step";

export default function Page() {
  return (
    <OnboardingPage stepId="profile">
      <ProfileStep />
    </OnboardingPage>
  );
}
