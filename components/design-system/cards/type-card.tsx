import { Clock } from "lucide-react";
import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import type { LucideIcon } from "lucide-react";

type TypeCardProps = {
  title: string;
  description: string;
  duration?: string;
  icon?: LucideIcon;
  onSelect?: () => void;
  href?: string;
  className?: string;
};

export function TypeCard({ title, description, duration, icon: Icon, onSelect, href, className }: TypeCardProps) {
  return (
    <SurfaceCard
      title={title}
      subtitle={description}
      onClick={onSelect}
      className={className}
      metadata={
        duration ? (
          <>
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{duration}</span>
          </>
        ) : undefined
      }
      primaryAction={href ? { label: "Select", href } : onSelect ? { label: "Select", onClick: onSelect } : undefined}
      badge={Icon ? <Icon className="h-6 w-6 text-muted-foreground" aria-hidden="true" /> : undefined}
    />
  );
}
