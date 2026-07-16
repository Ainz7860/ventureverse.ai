"use client";

import { PageLayout } from "@/components/design-system/layout/page-layout";
import { DecisionWizard } from "@/components/features/decisions/wizard";

export default function NewDecisionPage() {
  return (
    <PageLayout
      breadcrumbs={[
        { label: "Decisions", href: "/decisions" },
        { label: "New Decision", href: "/decisions/new" },
      ]}
      maxWidth="md"
    >
      <DecisionWizard />
    </PageLayout>
  );
}
