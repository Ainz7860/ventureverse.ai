import { cn } from "@/lib/utils";

export type PlaceholderProps = {
  title: string;
  description?: string;
  className?: string;
};

export function Placeholder({ title, description, className }: PlaceholderProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-card p-8 text-card-foreground shadow-sm",
        className,
      )}
    >
      <h1 className="text-h1 font-semibold">{title}</h1>
      {description ? <p className="mt-2 text-body-sm text-muted-foreground">{description}</p> : null}
    </div>
  );
}
