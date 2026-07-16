import { cn } from "@/lib/utils";
import { AIThinkingIndicator } from "@/components/design-system/ai/ai-thinking-indicator";

type AIResponseBlockProps = {
  title?: string;
  children?: React.ReactNode;
  loading?: boolean;
  footer?: React.ReactNode;
  className?: string;
};

export function AIResponseBlock({ title, children, loading, footer, className }: AIResponseBlockProps) {
  return (
    <div className={cn("rounded-lg border bg-card p-4 shadow-sm", className)}>
      {title ? <h4 className="text-sm font-medium">{title}</h4> : null}
      <div className={cn(title && "mt-3")}>
        {loading ? <AIThinkingIndicator /> : children}
      </div>
      {footer ? <div className="mt-4 border-t border-border pt-3 text-caption text-muted-foreground">{footer}</div> : null}
    </div>
  );
}
