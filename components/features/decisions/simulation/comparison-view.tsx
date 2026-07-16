"use client";

import { motion } from "framer-motion";
import { type SimulationResults } from "@/lib/mock-data/simulation";
import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from "recharts";
import { ArrowUpRight, ArrowDownRight, ShieldCheck, AlertTriangle } from "lucide-react";

type ComparisonViewProps = {
  baselineResults: SimulationResults;
  scenarioResults: SimulationResults;
  scenarioName: string;
};

export function ComparisonView({ baselineResults, scenarioResults, scenarioName }: ComparisonViewProps) {
  const baseSummary = baselineResults.summary;
  const diffSummary = scenarioResults.summary;
  
  // Merge data for a unified chart
  const mergedData = baselineResults.projections.map((b, i) => {
    const s = scenarioResults.projections[i] || { revenue: 0, profit: 0, churnRate: 0 };
    return {
      month: b.month,
      baselineRevenue: b.revenue,
      baselineProfit: b.profit,
      scenarioRevenue: s.revenue,
      scenarioProfit: s.profit,
    };
  });

  const revenueDelta = diffSummary.totalRevenue - baseSummary.totalRevenue;
  const profitDelta = diffSummary.totalProfit - baseSummary.totalProfit;
  const roiDelta = diffSummary.roi - baseSummary.roi;
  const cashDelta = diffSummary.cashBalance - baseSummary.cashBalance;

  const renderDelta = (delta: number, isCurrency = false, isPercentage = false, inverseGood = false) => {
    if (delta === 0) return <span className="text-muted-foreground">-</span>;
    const isPositive = delta > 0;
    const isGood = inverseGood ? !isPositive : isPositive;
    
    return (
      <div className={`flex items-center gap-1 text-xs font-bold ${isGood ? 'text-emerald-500' : 'text-destructive'}`}>
        {isPositive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
        {isCurrency ? `$${(Math.abs(delta) / 1000).toFixed(1)}k` : `${Math.abs(delta).toFixed(1)}${isPercentage ? '%' : ''}`}
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col h-full gap-6"
    >
      <div className="grid grid-cols-2 gap-4">
        {/* Baseline Summary */}
        <SurfaceCard title="" className="p-5 bg-background">
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4 border-b pb-2">Baseline</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <div className="text-[10px] text-muted-foreground font-bold uppercase mb-1">Revenue</div>
              <div className="text-lg font-bold">${(baseSummary.totalRevenue / 1000).toFixed(1)}k</div>
            </div>
            <div>
              <div className="text-[10px] text-muted-foreground font-bold uppercase mb-1">Profit</div>
              <div className="text-lg font-bold">${(baseSummary.totalProfit / 1000).toFixed(1)}k</div>
            </div>
            <div>
              <div className="text-[10px] text-muted-foreground font-bold uppercase mb-1">Est. ROI</div>
              <div className="text-lg font-bold">{baseSummary.roi}%</div>
            </div>
            <div>
              <div className="text-[10px] text-muted-foreground font-bold uppercase mb-1">Risk Level</div>
              <div className="text-sm font-bold uppercase mt-1">{baselineResults.riskLevel}</div>
            </div>
          </div>
        </SurfaceCard>

        {/* Scenario Summary */}
        <SurfaceCard title="" className="p-5 bg-primary/5 border-primary/20">
          <h3 className="text-xs font-bold uppercase tracking-wider text-primary mb-4 border-b border-primary/10 pb-2">{scenarioName}</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <div className="text-[10px] text-muted-foreground font-bold uppercase mb-1">Revenue</div>
              <div className="flex items-center gap-2">
                <div className="text-lg font-bold">${(diffSummary.totalRevenue / 1000).toFixed(1)}k</div>
                {renderDelta(revenueDelta, true)}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-muted-foreground font-bold uppercase mb-1">Profit</div>
              <div className="flex items-center gap-2">
                <div className="text-lg font-bold">${(diffSummary.totalProfit / 1000).toFixed(1)}k</div>
                {renderDelta(profitDelta, true)}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-muted-foreground font-bold uppercase mb-1">Est. ROI</div>
              <div className="flex items-center gap-2">
                <div className="text-lg font-bold">{diffSummary.roi}%</div>
                {renderDelta(roiDelta, false, true)}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-muted-foreground font-bold uppercase mb-1">Risk Level</div>
              <div className="text-sm font-bold uppercase mt-1 flex items-center gap-1">
                {scenarioResults.riskLevel}
                {scenarioResults.riskLevel !== baselineResults.riskLevel && (
                  <span className="text-[10px] text-muted-foreground lowercase ml-1">(changed)</span>
                )}
              </div>
            </div>
          </div>
        </SurfaceCard>
      </div>

      {/* Comparison Chart */}
      <SurfaceCard title="" className="p-5 flex-1 bg-background flex flex-col min-h-[300px]">
        <h3 className="text-sm font-semibold mb-6">Revenue & Profit Comparison</h3>
        <div className="flex-1 w-full min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mergedData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-border/40" vertical={false} />
              <XAxis dataKey="month" stroke="currentColor" className="text-muted-foreground text-xs" tickLine={false} axisLine={false} />
              <YAxis 
                stroke="currentColor" 
                className="text-muted-foreground text-xs" 
                tickLine={false} 
                axisLine={false}
                tickFormatter={(value) => `$${value/1000}k`}
              />
              <RechartsTooltip 
                contentStyle={{ borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'hsl(var(--background))' }}
                itemStyle={{ fontSize: '12px', fontWeight: 500 }}
                labelStyle={{ fontSize: '12px', color: 'hsl(var(--muted-foreground))', marginBottom: '4px' }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              
              <Line 
                type="monotone" 
                dataKey="baselineRevenue" 
                name="Baseline Rev"
                stroke="hsl(var(--muted-foreground))" 
                strokeWidth={2}
                strokeDasharray="4 4"
                dot={false}
              />
              <Line 
                type="monotone" 
                dataKey="scenarioRevenue" 
                name={`${scenarioName} Rev`}
                stroke="hsl(var(--primary))" 
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
              
              <Line 
                type="monotone" 
                dataKey="baselineProfit" 
                name="Baseline Profit"
                stroke="hsl(var(--muted-foreground))" 
                strokeWidth={1}
                strokeDasharray="2 2"
                dot={false}
              />
              <Line 
                type="monotone" 
                dataKey="scenarioProfit" 
                name={`${scenarioName} Profit`}
                stroke="#10b981" 
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </SurfaceCard>
    </motion.div>
  );
}
