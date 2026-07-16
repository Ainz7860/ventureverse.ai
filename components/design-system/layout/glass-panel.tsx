import { cn } from "@/lib/utils";

type GlassPanelProps = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "aside";
};

export function GlassPanel({ children, className, as: Comp = "div" }: GlassPanelProps) {
  return <Comp className={cn("glass-panel rounded-lg border border-border/50 shadow-md", className)}>{children}</Comp>;
}
