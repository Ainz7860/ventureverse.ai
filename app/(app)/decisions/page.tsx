"use client";

import { useState, useMemo } from "react";
import { PageLayout } from "@/components/design-system/layout/page-layout";
import { 
  DecisionHubOverview, 
  DecisionFilters, 
  DecisionList, 
  EmptyState,
  CreateDecisionModal 
} from "@/components/features/decisions";
import { Button } from "@/components/design-system/ui/button";
import { MOCK_HUB_STATS } from "@/lib/mock-data/decisions";
import { useDecisionStore } from "@/stores/decision-store";
import { useProjectStore } from "@/stores/project-store";
import { Plus } from "lucide-react";

export default function DecisionsHubPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sort, setSort] = useState("newest");
  const { activeProjectId } = useProjectStore();

  // Select the raw hubDecisions array — stable reference, no new array on every render.
  // Calling getProjectHubDecisions() inside a selector returns a new array each time → infinite loop.
  const allHubDecisions = useDecisionStore(state => state.hubDecisions);
  const hubDecisions = useMemo(
    () => allHubDecisions.filter(d => (d.projectId || "proj-default") === activeProjectId),
    [allHubDecisions, activeProjectId]
  );

  const filteredAndSortedDecisions = useMemo(() => {
    let result = [...hubDecisions];

    if (search.trim() !== "") {
      const q = search.toLowerCase();
      result = result.filter(d => d.title.toLowerCase().includes(q));
    }

    if (statusFilter !== "all") {
      result = result.filter(d => d.status === statusFilter);
    }

    result.sort((a, b) => {
      switch (sort) {
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case "oldest":
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case "high_confidence":
          return b.confidence - a.confidence;
        case "low_confidence":
          return a.confidence - b.confidence;
        default:
          return 0;
      }
    });

    return result;
  }, [search, statusFilter, sort, hubDecisions]);

  return (
    <PageLayout
      title="Decision Hub"
      description="Your intelligent workspace for framing, simulating, and reviewing business decisions."
      maxWidth="lg"
      actions={
        <CreateDecisionModal>
          <Button className="shadow-sm">
            <Plus className="mr-2 h-4 w-4" />
            New Decision
          </Button>
        </CreateDecisionModal>
      }
    >
      <div className="mt-2 space-y-8">
        <DecisionHubOverview stats={MOCK_HUB_STATS} />
        
        <div className="space-y-6">
          <DecisionFilters
            search={search}
            onSearchChange={setSearch}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            sort={sort}
            onSortChange={setSort}
          />
          
          {hubDecisions.length === 0 ? (
            <EmptyState />
          ) : (
            <DecisionList decisions={filteredAndSortedDecisions} />
          )}
        </div>
      </div>
    </PageLayout>
  );
}
