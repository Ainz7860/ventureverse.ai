import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/design-system/ui/button";

export type SurfaceCardAction = {
  label: string;
  onClick?: () => void;
  href?: string;
  variant?: "default" | "secondary" | "ghost";
  icon?: React.ElementType;
};

export type SurfaceCardProps = {
  overline?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  badge?: React.ReactNode;
  metadata?: React.ReactNode;
  primaryAction?: SurfaceCardAction;
  secondaryAction?: SurfaceCardAction;
  selected?: boolean;
  accentBorder?: boolean;
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
};

function ActionButton({ action, defaultVariant }: { action: SurfaceCardAction; defaultVariant: "default" | "ghost" }) {
  const variant = action.variant ?? defaultVariant;
  const Icon = action.icon;
  if (action.href) {
    return (
      <Button variant={variant} size="sm" asChild>
        <Link href={action.href}>
          {Icon ? <Icon className="mr-2 h-4 w-4" /> : null}
          {action.label}
        </Link>
      </Button>
    );
  }
  return (
    <Button variant={variant} size="sm" onClick={action.onClick}>
      {Icon ? <Icon className="mr-2 h-4 w-4" /> : null}
      {action.label}
    </Button>
  );
}

export function SurfaceCard({
  overline,
  title,
  subtitle,
  badge,
  metadata,
  primaryAction,
  secondaryAction,
  selected,
  accentBorder,
  children,
  className,
  onClick,
}: SurfaceCardProps) {
  const Comp = onClick ? "button" : "div";

  return (
    <Comp
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={cn(
        "group w-full rounded-xl border border-border/60 bg-card p-5 text-left text-card-foreground shadow-sm transition-all duration-300",
        "hover:border-border/80 hover:shadow-card-hover hover:-translate-y-0.5",
        selected && "border-2 border-primary shadow-glow",
        accentBorder && "border-l-4 border-l-primary",
        onClick && "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        {overline ? <p className="text-overline text-muted-foreground">{overline}</p> : <span />}
        {badge}
      </div>
      <h3 className="mt-1 text-h3 font-semibold">{title}</h3>
      {subtitle ? <p className="mt-1 text-body-sm text-muted-foreground">{subtitle}</p> : null}
      {children}
      {metadata ? (
        <div className="mt-4 flex flex-wrap items-center gap-2 text-caption text-muted-foreground">{metadata}</div>
      ) : null}
      {(primaryAction || secondaryAction) && (
        <div className="mt-4 flex flex-wrap gap-2">
          {primaryAction ? <ActionButton action={primaryAction} defaultVariant="default" /> : null}
          {secondaryAction ? <ActionButton action={secondaryAction} defaultVariant="ghost" /> : null}
        </div>
      )}
    </Comp>
  );
}
