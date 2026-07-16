import Link from "next/link";
import { Placeholder } from "@/components/design-system/placeholder";
import { Button } from "@/components/design-system/ui/button";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md space-y-4">
        <Placeholder title="Log In" description="Authentication — Phase 2" />
        <div className="flex gap-2">
          <Button asChild variant="secondary">
            <Link href="/signup">Sign Up</Link>
          </Button>
          <Button asChild variant="ghost">
            <Link href="/forgot-password">Forgot Password</Link>
          </Button>
          <Button asChild>
            <Link href="/onboarding/welcome">Preview App</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
