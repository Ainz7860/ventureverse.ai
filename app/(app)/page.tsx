"use client";

import { useOnboarding } from "@/hooks/use-onboarding";
import { ProjectDashboard } from "@/components/projects/project-dashboard";
import { CommandCenterSkeleton } from "@/components/features/command-center/command-center-skeleton";

export default function AppHomePage() {
  const { isLoaded } = useOnboarding();

  if (!isLoaded) {
    return (
      <div className="mx-auto w-full max-w-5xl px-4 py-6 md:px-8">
        <CommandCenterSkeleton />
      </div>
    );
  }

  return <ProjectDashboard />;
}
