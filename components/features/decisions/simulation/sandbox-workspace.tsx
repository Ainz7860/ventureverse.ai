"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, SplitSquareHorizontal, Download, FileText, BarChart2, GitBranch, FlaskConical } from "lucide-react";
import { Button } from "@/components/design-system/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/design-system/ui/tabs";
import { 
  DEFAULT_BASELINE_VARIABLES, 
  DEFAULT_SCENARIO_A_VARIABLES, 
  runSimulation, 
  type SimulationVariables,
  type SimulationResults
} from "@/lib/mock-data/simulation";
import { ScenarioControls } from "./scenario-controls";
import { ResultsPanel } from "./results-panel";
import { ComparisonView } from "./comparison-view";
import { RiskConfidenceMeters } from "./risk-confidence-meters";
import { SensitivityAnalysis } from "./sensitivity-analysis";
import { useToast } from "@/components/design-system/ui/use-toast";
import { cn } from "@/lib/utils";

const NAV_TABS = [
  { label: "Frame", href: "frame", icon: FileText },
  { label: "Strategies", href: "strategies", icon: BarChart2 },
  { label: "Decision Tree", href: "tree", icon: GitBranch },
  { label: "Simulation", href: "simulation", icon: FlaskConical },
];

export function SandboxWorkspace({ decisionTitle, decisionId }: { decisionTitle: string; decisionId?: string }) {
  const { toast } = useToast();
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState("baseline");
  
  // States for scenarios
  const [baselineVars, setBaselineVars] = useState<SimulationVariables>(DEFAULT_BASELINE_VARIABLES);
  const [scenarioAVars, setScenarioAVars] = useState<SimulationVariables>(DEFAULT_SCENARIO_A_VARIABLES);

  // Memos for live projections
  const baselineResults = useMemo(() => runSimulation(baselineVars), [baselineVars]);
  const scenarioAResults = useMemo(() => runSimulation(scenarioAVars), [scenarioAVars]);

  // Which results to show in the right sidebar
  const activeResults = activeTab === "scenario-a" ? scenarioAResults : baselineResults;
  const activeVars = activeTab === "scenario-a" ? scenarioAVars : baselineVars;

  const handleSave = (scenarioName: string) => {
    toast({
      title: "Scenario Saved",
      description: `${scenarioName} has been saved to your decision workspace.`,
    });
  };

  const handleExport = (format: 'json' | 'csv' | 'pdf') => {
    if (format === 'pdf') {
      toast({
        title: "Exporting PDF",
        description: "PDF generation is starting...",
      });
      return;
    }

    const data = {
      variables: activeVars,
      summary: activeResults.summary,
      projections: activeResults.projections,
    };

    let content = "";
    let filename = `simulation-export.${format}`;
    let type = "text/plain";

    if (format === 'json') {
      content = JSON.stringify(data, null, 2);
      type = "application/json";
    } else if (format === 'csv') {
      const headers = ["Month", "Revenue", "Costs", "Profit", "ChurnRate", "CashBalance"];
      const rows = activeResults.projections.map(p => 
        [p.month, p.revenue, p.costs, p.profit, p.churnRate, p.cashBalance].join(",")
      );
      content = [headers.join(","), ...rows].join("\n");
      type = "text/csv";
    }

    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: `Exported ${format.toUpperCase()}`,
      description: `File ${filename} downloaded successfully.`,
    });
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col bg-background/50 overflow-hidden font-sans">
      {/* Header */}
      <div className="flex flex-col border-b bg-background">
        <div className="flex items-center justify-between px-6 py-3">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild className="h-8 w-8 text-muted-foreground">
              <Link href={decisionId ? `/decisions/${decisionId}/frame` : "/decisions"}>
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
            <div>
              <h1 className="text-lg font-bold leading-tight">Business Sandbox</h1>
              <p className="text-xs text-muted-foreground">Simulating: {decisionTitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" onClick={() => handleExport('csv')}>
              <Download className="h-4 w-4 mr-2" />
              CSV
            </Button>
            <Button variant="secondary" size="sm" onClick={() => handleExport('json')}>
              <Download className="h-4 w-4 mr-2" />
              JSON
            </Button>
            <Button variant="secondary" size="sm" onClick={() => handleExport('pdf')}>
              <Download className="h-4 w-4 mr-2" />
              PDF
            </Button>
          </div>
        </div>

        {/* Nav Tabs */}
        {decisionId && (
          <div className="flex items-center gap-0 px-4 overflow-x-auto scrollbar-none">
            {NAV_TABS.map((tab) => {
              const href = `/decisions/${decisionId}/${tab.href}`;
              const isActive = pathname === href;
              const Icon = tab.icon;
              return (
                <Link
                  key={tab.href}
                  href={href}
                  className={cn(
                    "flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap",
                    isActive
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Controls Panel */}
        <div className="w-[340px] border-r bg-background flex-none overflow-y-auto custom-scrollbar">
          {activeTab === "baseline" && (
            <ScenarioControls 
              title="Baseline Parameters"
              variables={baselineVars} 
              onChange={setBaselineVars}
              onReset={() => setBaselineVars(DEFAULT_BASELINE_VARIABLES)}
              onSave={() => handleSave("Baseline")}
            />
          )}
          {activeTab === "scenario-a" && (
            <ScenarioControls 
              title="Scenario A Parameters"
              variables={scenarioAVars} 
              onChange={setScenarioAVars}
              onReset={() => setScenarioAVars(DEFAULT_SCENARIO_A_VARIABLES)}
              onSave={() => handleSave("Scenario A")}
            />
          )}
          {activeTab === "compare" && (
            <div className="p-6 h-full flex flex-col items-center justify-center text-center space-y-4">
              <SplitSquareHorizontal className="h-12 w-12 text-muted-foreground/30" />
              <div>
                <h3 className="font-semibold text-sm">Comparison Mode</h3>
                <p className="text-xs text-muted-foreground mt-2 max-w-[200px] mx-auto">
                  Adjust variables in the individual scenario tabs to see them compared here.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Center Results Panel */}
        <div className="flex-1 bg-muted/10 p-6 overflow-y-auto custom-scrollbar">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <TabsList>
                <TabsTrigger value="baseline">Baseline</TabsTrigger>
                <TabsTrigger value="scenario-a">Scenario A</TabsTrigger>
                <TabsTrigger value="compare">
                  <SplitSquareHorizontal className="h-3.5 w-3.5 mr-2" />
                  Compare
                </TabsTrigger>
              </TabsList>
            </div>

            <div className="flex-1 min-h-0">
              <TabsContent value="baseline" className="h-full m-0 data-[state=inactive]:hidden">
                <ResultsPanel results={baselineResults} variables={baselineVars} />
              </TabsContent>
              <TabsContent value="scenario-a" className="h-full m-0 data-[state=inactive]:hidden">
                <ResultsPanel results={scenarioAResults} variables={scenarioAVars} />
              </TabsContent>
              <TabsContent value="compare" className="h-full m-0 data-[state=inactive]:hidden">
                <ComparisonView 
                  baselineResults={baselineResults}
                  scenarioResults={scenarioAResults}
                  scenarioName="Scenario A"
                />
              </TabsContent>
            </div>
          </Tabs>
        </div>

        {/* Right Analysis Panel */}
        {activeTab !== "compare" && (
          <div className="w-[300px] border-l bg-background flex-none overflow-y-auto custom-scrollbar p-6 space-y-6">
            <RiskConfidenceMeters 
              riskLevel={activeResults.riskLevel}
              confidenceScore={activeResults.confidenceScore}
              confidenceReason={activeResults.confidenceReason}
            />
            <SensitivityAnalysis variables={activeVars} />
          </div>
        )}
      </div>
    </div>
  );
}
