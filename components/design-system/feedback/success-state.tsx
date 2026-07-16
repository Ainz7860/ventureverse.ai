import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/design-system/ui/button";

type SuccessStateProps = {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
};

export function SuccessState({ title, description, actionLabel, onAction, className }: SuccessStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center px-4 py-12 text-center", className)} role="status">
      <CheckCircle2 className="mb-4 h-10 w-10 text-success" aria-hidden="true" />
      <h3 className="text-h3 font-semibold">{title}</h3>
      {description ? <p className="mt-2 max-w-sm text-body-sm text-muted-foreground">{description}</p> : null}
      {actionLabel && onAction ? (
        <Button className="mt-6" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
