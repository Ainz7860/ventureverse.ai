"use client";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/design-system/ui/popover";
import { cn } from "@/lib/utils";

type GlossaryTooltipProps = {
  term: string;
  definition: string;
  context?: string;
  children?: React.ReactNode;
  className?: string;
};

export function GlossaryTooltip({ term, definition, context, children, className }: GlossaryTooltipProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={cn(
            "inline border-b border-dashed border-primary/50 text-inherit underline-offset-2 hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm",
            className,
          )}
          aria-label={`Definition of ${term}`}
        >
          {children ?? term}
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-80" side="top">
        <p className="text-sm font-medium">{term}</p>
        <p className="mt-1 text-body-sm text-muted-foreground">{definition}</p>
        {context ? (
          <p className="mt-2 text-caption text-muted-foreground">
            <span className="font-medium">In your situation: </span>
            {context}
          </p>
        ) : null}
      </PopoverContent>
    </Popover>
  );
}
