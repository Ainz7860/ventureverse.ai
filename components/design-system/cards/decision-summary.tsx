import { cn } from "@/lib/utils";
import { StrategyBadge } from "@/components/design-system/badges/strategy-badge";
import { ConfidenceBadge } from "@/components/design-system/badges/confidence-badge";
import { LifecycleBadge } from "@/components/design-system/badges/lifecycle-badge";
import type { LifecycleState, StrategyType } from "@/lib/design-system/types";

type DecisionSummaryProps = {
  title: string;
  decisionType: string;
  lifecycleState: LifecycleState;
  chosenStrategy?: StrategyType;
  confidence?: number;
  rationale?: string;
  assumptions?: string[];
  rejectedAlternatives?: string[];
  className?: string;
  compact?: boolean;
};

export function DecisionSummary({
  title,
  decisionType,
  lifecycleState,
  chosenStrategy,
  confidence,
  rationale,
  assumptions,
  rejectedAlternatives,
  className,
  compact,
}: DecisionSummaryProps) {
  return (
    <article
      className={cn(
        "rounded-lg border bg-card text-card-foreground shadow-sm",
        compact ? "p-4" : "p-6",
        className,
      )}
    >
      <header className="space-y-2 border-b border-border pb-4">
        <p className="text-overline text-muted-foreground">{decisionType}</p>
        <h2 className="text-h2 font-semibold">{title}</h2>
        <div className="flex flex-wrap gap-2">
          <LifecycleBadge state={lifecycleState} />
          {chosenStrategy ? <StrategyBadge type={chosenStrategy} /> : null}
          {confidence !== undefined ? <ConfidenceBadge score={confidence} /> : null}
        </div>
      </header>
      <div className={cn("space-y-4", compact ? "pt-4" : "pt-6")}>
        {rationale ? (
          <section>
            <h3 className="text-sm font-medium">Rationale</h3>
            <p className="mt-1 text-body-sm text-muted-foreground">{rationale}</p>
          </section>
        ) : null}
        {assumptions?.length ? (
          <section>
            <h3 className="text-sm font-medium">Key assumptions</h3>
            <ul className="mt-1 list-inside list-disc text-body-sm text-muted-foreground">
              {assumptions.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </section>
        ) : null}
        {rejectedAlternatives?.length ? (
          <section>
            <h3 className="text-sm font-medium">Alternatives considered</h3>
            <ul className="mt-1 list-inside list-disc text-body-sm text-muted-foreground">
              {rejectedAlternatives.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </article>
  );
}
