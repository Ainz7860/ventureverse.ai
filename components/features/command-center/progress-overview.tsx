"use client";

import { ChartContainer } from "@/components/design-system/data/chart-container";
import { SectionLayout } from "@/components/design-system/layout/page-layout";
import type { ProgressDataPoint } from "@/lib/mock-data/dashboard";

type ProgressOverviewProps = {
  data: ProgressDataPoint[];
  className?: string;
};

export function ProgressOverview({ data, className }: ProgressOverviewProps) {
  return (
    <SectionLayout
      title="Progress Overview"
      description="Decisions made and insights gained per week"
      className={className}
    >
      <ChartContainer
        data={data}
        type="bar"
        xKey="week"
        yKeys={[
          {
            key: "decisions",
            label: "Decisions",
            color: "hsl(var(--primary))",
          },
          {
            key: "insights",
            label: "Insights",
            color: "hsl(var(--brand-secondary))",
          },
        ]}
        title="Weekly Activity"
        description="Your decision-making and learning activity over the past 4 weeks"
        showTable
        height={220}
      />
    </SectionLayout>
  );
}
