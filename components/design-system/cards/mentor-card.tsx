import { Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import { Button } from "@/components/design-system/ui/button";
import { cn } from "@/lib/utils";

type MentorCardProps = {
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  href?: string;
  onCta?: () => void;
  onWhy?: () => void;
  className?: string;
};

export function MentorCard({ title, subtitle, ctaLabel = "Start here", href, onCta, onWhy, className }: MentorCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ scale: 1.01, translateY: -2 }}
      className={cn("group relative overflow-hidden rounded-xl", className)}
    >
      {/* Animated gradient border effect */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-brand-accent/20 via-primary/20 to-brand-accent/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      
      {/* Glowing background */}
      <div className="absolute -inset-1 z-0 bg-gradient-to-r from-brand-accent/30 to-primary/30 opacity-20 blur-xl transition-all duration-500 group-hover:opacity-40 group-hover:blur-2xl" aria-hidden="true" />
      
      <div className="relative z-10 h-full">
        <SurfaceCard
          overline="AI Mentor Suggestion"
          title={<span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent font-semibold tracking-tight">{title}</span>}
          subtitle={<span className="text-muted-foreground leading-relaxed">{subtitle}</span>}
          accentBorder
          badge={
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 shadow-[0_0_15px_rgba(var(--primary),0.3)]">
              <Sparkles className="h-5 w-5 text-primary" aria-hidden="true" />
            </div>
          }
          className="h-full border-primary/20 bg-card/60 shadow-lg backdrop-blur-md transition-colors duration-500 group-hover:border-primary/40 group-hover:bg-card/80"
          primaryAction={href ? { label: ctaLabel, href, icon: ArrowRight } : { label: ctaLabel, onClick: onCta, icon: ArrowRight }}
          secondaryAction={onWhy ? { label: "Why this?", onClick: onWhy, variant: "ghost" } : undefined}
        />
      </div>
    </motion.div>
  );
}

export function MentorBanner({ title, subtitle, ctaLabel, href, onDismiss, className }: MentorCardProps & { onDismiss?: () => void }) {
  return (
    <div className={className}>
      <MentorCard title={title} subtitle={subtitle} ctaLabel={ctaLabel} href={href} />
      {onDismiss ? (
        <Button variant="ghost" size="sm" className="mt-2" onClick={onDismiss}>
          Dismiss
        </Button>
      ) : null}
    </div>
  );
}

export function DegradedBanner({ message, onRetry, className }: { message: string; onRetry?: () => void; className?: string }) {
  return (
    <div
      role="status"
      className={`flex items-center justify-between gap-4 rounded-md border border-warning/30 bg-warning/10 px-4 py-3 text-sm ${className ?? ""}`}
    >
      <span>{message}</span>
      {onRetry ? (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          Retry
        </Button>
      ) : null}
    </div>
  );
}
