"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Breadcrumb, type BreadcrumbItem } from "@/components/design-system/ui/breadcrumb";

type PageLayoutProps = {
  children: React.ReactNode;
  title?: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: React.ReactNode;
  className?: string;
  maxWidth?: "sm" | "md" | "lg" | "full";
};

const widths = {
  sm: "max-w-2xl",
  md: "max-w-3xl",
  lg: "max-w-5xl",
  full: "max-w-none",
};

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.04 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 300, damping: 26, mass: 0.8 },
  },
};

export function PageLayout({
  children,
  title,
  description,
  breadcrumbs,
  actions,
  className,
  maxWidth = "lg",
}: PageLayoutProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className={cn("mx-auto w-full px-4 py-6 md:px-8", widths[maxWidth], className)}
    >
      {breadcrumbs?.length ? (
        <motion.div variants={itemVariants}>
          <Breadcrumb items={breadcrumbs} className="mb-4" />
        </motion.div>
      ) : null}

      {(title || actions) && (
        <motion.header
          variants={itemVariants}
          className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"
        >
          <div className="relative">
            {title ? (
              <div className="relative inline-block">
                <h1 className="text-2xl font-bold tracking-tight text-gradient-primary">{title}</h1>
                {/* Underline glow */}
                <motion.div
                  className="absolute -bottom-1 left-0 h-px rounded-full"
                  style={{
                    background: "linear-gradient(90deg, hsl(var(--primary) / 0.7), hsl(var(--brand-accent) / 0.4), transparent)",
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                />
              </div>
            ) : null}
            {description ? (
              <motion.p
                variants={itemVariants}
                className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-2xl"
              >
                {description}
              </motion.p>
            ) : null}
          </div>
          {actions ? (
            <div className="flex shrink-0 gap-2">{actions}</div>
          ) : null}
        </motion.header>
      )}

      <motion.div variants={itemVariants}>{children}</motion.div>
    </motion.div>
  );
}

type SectionLayoutProps = {
  children: React.ReactNode;
  title?: string;
  description?: string;
  className?: string;
};

export function SectionLayout({ children, title, description, className }: SectionLayoutProps) {
  return (
    <section className={cn("space-y-4", className)}>
      {title ? (
        <div>
          <h2 className="text-h2 font-semibold">{title}</h2>
          {description ? <p className="mt-1 text-body-sm text-muted-foreground">{description}</p> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

type FlowLayoutProps = {
  children: React.ReactNode;
  stepIndicator?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
};

export function FlowLayout({ children, stepIndicator, footer, className }: FlowLayoutProps) {
  return (
    <div className={cn("flex min-h-full flex-col", className)}>
      {stepIndicator ? <div className="mb-6">{stepIndicator}</div> : null}
      <div className="flex-1">{children}</div>
      {footer ? (
        <div className="sticky bottom-0 mt-8 border-t border-border/60 bg-background/80 py-4 backdrop-blur md:static md:border-0 md:bg-transparent md:py-0">
          {footer}
        </div>
      ) : null}
    </div>
  );
}
