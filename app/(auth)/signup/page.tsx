import Link from "next/link";
import { Placeholder } from "@/components/design-system/placeholder";
import { Button } from "@/components/design-system/ui/button";

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md space-y-4">
        <Placeholder title="Sign Up" description="Authentication — Phase 2" />
        <Button asChild variant="secondary">
          <Link href="/login">Back to Log In</Link>
        </Button>
      </div>
    </div>
  );
}
