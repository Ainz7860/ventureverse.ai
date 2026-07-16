import Link from "next/link";
import { Clock } from "lucide-react";
import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import { LifecycleBadge } from "@/components/design-system/badges/lifecycle-badge";
import type { LifecycleState } from "@/lib/design-system/types";

type DecisionCardProps = {
  title: string;
  type: string;
  state: LifecycleState;
  updatedAt?: string;
  href: string;
  className?: string;
};

export function DecisionCard({ title, type, state, updatedAt, href, className }: DecisionCardProps) {
  return (
    <Link href={href} className="block">
      <SurfaceCard
        overline={type}
        title={title}
        badge={<LifecycleBadge state={state} />}
        metadata={
          updatedAt ? (
            <>
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{updatedAt}</span>
            </>
          ) : undefined
        }
        className={className}
      />
    </Link>
  );
}
