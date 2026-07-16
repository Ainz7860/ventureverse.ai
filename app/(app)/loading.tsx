import { CommandCenterSkeleton } from "@/components/features/command-center/command-center-skeleton";

export default function AppLoading() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 md:px-8">
      <CommandCenterSkeleton />
    </div>
  );
}
