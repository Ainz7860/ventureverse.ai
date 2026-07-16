import Link from "next/link";
import { Button } from "@/components/design-system/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-h1">Page not found</h1>
      <p className="text-body-sm text-muted-foreground">The page you requested does not exist.</p>
      <div className="flex gap-2">
        <Button asChild>
          <Link href="/">Home</Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href="/decisions">Decisions</Link>
        </Button>
      </div>
    </div>
  );
}
