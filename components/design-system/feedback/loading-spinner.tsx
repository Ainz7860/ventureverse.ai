import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type SpinnerProps = {
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
};

const sizes = { sm: "h-4 w-4", md: "h-6 w-6", lg: "h-8 w-8" };

export function LoadingSpinner({ size = "md", className, label = "Loading" }: SpinnerProps) {
  return (
    <div role="status" className={cn("inline-flex items-center justify-center", className)}>
      <Loader2 className={cn("animate-spin text-muted-foreground", sizes[size])} aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </div>
  );
}
