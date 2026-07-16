"use client";

import { RefreshCcw, Save } from "lucide-react";
import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import { Button } from "@/components/design-system/ui/button";
import { Slider } from "@/components/design-system/ui/slider";
import { type SimulationVariables } from "@/lib/mock-data/simulation";

type ScenarioControlsProps = {
  variables: SimulationVariables;
  onChange: (vars: SimulationVariables) => void;
  onReset: () => void;
  onSave: () => void;
  title: string;
};

export function ScenarioControls({ variables, onChange, onReset, onSave, title }: ScenarioControlsProps) {
  const handleChange = (key: keyof SimulationVariables, value: number) => {
    onChange({ ...variables, [key]: value });
  };

  return (
    <SurfaceCard title="" className="p-5 h-full flex flex-col bg-background/50 border-primary/10">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-border/50">
        <div>
          <h2 className="text-sm font-semibold">{title}</h2>
          <p className="text-xs text-muted-foreground mt-1">Adjust variables to simulate impact.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" onClick={onReset} className="h-7 w-7" title="Reset">
            <RefreshCcw className="h-3.5 w-3.5 text-muted-foreground" />
          </Button>
          <Button variant="secondary" size="icon" onClick={onSave} className="h-7 w-7" title="Save Scenario">
            <Save className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      <div className="space-y-6 flex-1 overflow-y-auto custom-scrollbar pr-2 pb-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium">Price Increase</label>
            <span className="text-xs font-mono text-primary bg-primary/10 px-1.5 py-0.5 rounded">
              +{variables.priceIncrease}%
            </span>
          </div>
          <Slider 
            value={[variables.priceIncrease]} 
            onValueChange={([v]) => handleChange("priceIncrease", v)}
            max={50} 
            step={1} 
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium">Marketing Spend /mo</label>
            <span className="text-xs font-mono text-primary bg-primary/10 px-1.5 py-0.5 rounded">
              ${variables.marketingSpend}k
            </span>
          </div>
          <Slider 
            value={[variables.marketingSpend]} 
            onValueChange={([v]) => handleChange("marketingSpend", v)}
            max={100} 
            step={5} 
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium">Support Team Size</label>
            <span className="text-xs font-mono text-primary bg-primary/10 px-1.5 py-0.5 rounded">
              {variables.teamSize} heads
            </span>
          </div>
          <Slider 
            value={[variables.teamSize]} 
            onValueChange={([v]) => handleChange("teamSize", v)}
            min={1}
            max={20} 
            step={1} 
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium">Timeline</label>
            <span className="text-xs font-mono text-primary bg-primary/10 px-1.5 py-0.5 rounded">
              {variables.timelineMonths} months
            </span>
          </div>
          <Slider 
            value={[variables.timelineMonths]} 
            onValueChange={([v]) => handleChange("timelineMonths", v)}
            min={3}
            max={24} 
            step={1} 
          />
        </div>

        <div className="space-y-3 pt-4 border-t border-border/50">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-amber-500">Risk Tolerance</label>
            <span className="text-xs font-mono text-amber-500 bg-amber-500/10 px-1.5 py-0.5 rounded">
              {variables.riskTolerance} / 10
            </span>
          </div>
          <Slider 
            value={[variables.riskTolerance]} 
            onValueChange={([v]) => handleChange("riskTolerance", v)}
            min={1}
            max={10} 
            step={1}
            className="[&_[role=slider]]:border-amber-500 [&_.bg-primary]:bg-amber-500"
          />
          <p className="text-[10px] text-muted-foreground pt-1">
            Higher risk tolerance allows AI to project more aggressive growth at the expense of potential churn spikes.
          </p>
        </div>
      </div>
    </SurfaceCard>
  );
}
