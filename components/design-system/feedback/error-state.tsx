import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/design-system/ui/button";

type ErrorStateProps = {
  title?: string;
  description?: string;
  onRetry?: () => void;
  onHome?: () => void;
  className?: string;
};

export function ErrorState({
  title = "Something went wrong",
  description = "Please try again or return home.",
  onRetry,
  onHome,
  className,
}: ErrorStateProps) {
  return (
    <div role="alert" className={cn("flex flex-col items-center justify-center px-4 py-12 text-center", className)}>
      <AlertCircle className="mb-4 h-10 w-10 text-destructive" aria-hidden="true" />
      <h3 className="text-h3 font-semibold">{title}</h3>
      <p className="mt-2 max-w-sm text-body-sm text-muted-foreground">{description}</p>
      <div className="mt-6 flex gap-2">
        {onRetry ? <Button onClick={onRetry}>Try again</Button> : null}
        {onHome ? (
          <Button variant="secondary" onClick={onHome}>
            Home
          </Button>
        ) : null}
      </div>
    </div>
  );
}
