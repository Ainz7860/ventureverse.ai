import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { AlertCircle, CheckCircle2, Info, AlertTriangle, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/design-system/ui/button";

const alertVariants = cva("relative w-full rounded-lg border p-4", {
  variants: {
    variant: {
      default: "border-border bg-background text-foreground",
      info: "border-info/30 bg-info/5 text-foreground",
      success: "border-success/30 bg-success/5 text-foreground",
      warning: "border-warning/30 bg-warning/5 text-foreground",
      destructive: "border-destructive/30 bg-destructive/5 text-foreground",
    },
  },
  defaultVariants: { variant: "default" },
});

const icons = {
  default: Info,
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  destructive: AlertCircle,
};

export interface AlertBannerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {
  title?: string;
  onDismiss?: () => void;
}

export function AlertBanner({ className, variant = "default", title, children, onDismiss, ...props }: AlertBannerProps) {
  const Icon = icons[variant ?? "default"];
  return (
    <div role="alert" className={cn(alertVariants({ variant }), className)} {...props}>
      <div className="flex gap-3">
        <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
        <div className="flex-1 space-y-1">
          {title ? <h5 className="text-sm font-medium leading-none">{title}</h5> : null}
          {children ? <div className="text-body-sm text-muted-foreground">{children}</div> : null}
        </div>
        {onDismiss ? (
          <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={onDismiss} aria-label="Dismiss">
            <X className="h-4 w-4" />
          </Button>
        ) : null}
      </div>
    </div>
  );
}
