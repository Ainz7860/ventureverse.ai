"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend, ReferenceLine } from "recharts";
import { Target, Activity, DollarSign, AlertTriangle, TrendingUp, HelpCircle, Briefcase, Percent, Calculator, Users, Wallet, Calendar, LineChart as LineChartIcon, Lightbulb } from "lucide-react";
import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import { Badge } from "@/components/design-system/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/design-system/ui/tooltip";
import { Slider } from "@/components/design-system/ui/slider";
import { type SimulationResults, type SimulationVariables, recalculateForReplay } from "@/lib/mock-data/simulation";
import { useState, useMemo } from "react";

type ResultsPanelProps = {
  results: SimulationResults;
  variables: SimulationVariables;
};

export function ResultsPanel({ results, variables }: ResultsPanelProps) {
  const { projections, turningPoints, recommendations } = results;
  const [replayMonth, setReplayMonth] = useState<number>(projections.length);

  // Recalculate summary and observations based on replay slider
  const { summary, aiObservations } = useMemo(() => {
    if (replayMonth === projections.length) {
      return { summary: results.summary, aiObservations: results.aiObservations };
    }
    const recalculated = recalculateForReplay(variables, projections, replayMonth);
    return { 
      summary: recalculated.summary || results.summary, 
      aiObservations: recalculated.aiObservations || results.aiObservations 
    };
  }, [results, variables, replayMonth, projections]);

  return (
    <div className="flex flex-col h-full gap-6">
      {/* Metrics Grid */}
      <TooltipProvider delayDuration={100}>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          <SurfaceCard title="" className="p-4 bg-background">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <DollarSign className="h-4 w-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Proj. Revenue</span>
              </div>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-3.5 w-3.5 text-muted-foreground/50 hover:text-primary cursor-help transition-colors" />
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p className="text-xs max-w-[200px]">Driven by your {variables.priceIncrease}% price hike and ${variables.marketingSpend}k marketing spend.</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <div className="text-xl font-bold">${(summary.totalRevenue / 1000).toFixed(1)}k</div>
          </SurfaceCard>
          
          <SurfaceCard title="" className="p-4 bg-background">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Target className="h-4 w-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Avg Margin</span>
              </div>
            </div>
            <div className="text-xl font-bold">{summary.margin}%</div>
          </SurfaceCard>
          
          <SurfaceCard title="" className="p-4 bg-background">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Activity className="h-4 w-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Avg Churn</span>
              </div>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-3.5 w-3.5 text-muted-foreground/50 hover:text-primary cursor-help transition-colors" />
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p className="text-xs max-w-[200px]">Impacted by {variables.priceIncrease}% price increase, offset by team size of {variables.teamSize}.</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <div className="text-xl font-bold">{summary.avgChurn}%</div>
          </SurfaceCard>

          <SurfaceCard title="" className="p-4 bg-background">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Briefcase className="h-4 w-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Operating Cost</span>
              </div>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-3.5 w-3.5 text-muted-foreground/50 hover:text-primary cursor-help transition-colors" />
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p className="text-xs max-w-[200px]">Base costs + ${variables.teamSize * 6}k/mo for your {variables.teamSize} team members.</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <div className="text-xl font-bold">${(summary.operatingCost / 1000).toFixed(1)}k/mo</div>
          </SurfaceCard>

          <SurfaceCard title="" className="p-4 bg-background">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Percent className="h-4 w-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Est. ROI</span>
              </div>
            </div>
            <div className="text-xl font-bold">{summary.roi}%</div>
          </SurfaceCard>

          <SurfaceCard title="" className="p-4 bg-background">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calculator className="h-4 w-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider">CAC</span>
              </div>
            </div>
            <div className="text-xl font-bold">${summary.cac}</div>
          </SurfaceCard>

          <SurfaceCard title="" className="p-4 bg-background">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Users className="h-4 w-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider">LTV</span>
              </div>
            </div>
            <div className="text-xl font-bold">${summary.ltv}</div>
          </SurfaceCard>

          <SurfaceCard title="" className="p-4 bg-background">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Wallet className="h-4 w-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider">End Cash</span>
              </div>
            </div>
            <div className="text-xl font-bold">${(summary.cashBalance / 1000).toFixed(1)}k</div>
          </SurfaceCard>

          <SurfaceCard title="" className="p-4 bg-background">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Break-Even</span>
              </div>
            </div>
            <div className="text-xl font-bold">{summary.breakEvenMonth || 'N/A'}</div>
          </SurfaceCard>

          <SurfaceCard title="" className="p-4 bg-background">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <LineChartIcon className="h-4 w-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Growth Rate</span>
              </div>
            </div>
            <div className="text-xl font-bold">{summary.monthlyGrowthRate}% /mo</div>
          </SurfaceCard>
        </div>
      </TooltipProvider>

      {/* Decision Replay Slider */}
      <SurfaceCard title="" className="p-5 bg-background">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-primary">
            <Calendar className="h-4 w-4" />
            <h4 className="text-sm font-semibold uppercase tracking-wider">Decision Replay Timeline</h4>
          </div>
          <Badge variant="outline" className="text-xs">
            Viewing Month {replayMonth} of {projections.length}
          </Badge>
        </div>
        <div className="px-2">
          <Slider 
            defaultValue={[projections.length]} 
            max={projections.length} 
            min={1} 
            step={1}
            value={[replayMonth]}
            onValueChange={(vals) => setReplayMonth(vals[0])}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-2">
            <span>Start</span>
            <span>Month {Math.round(projections.length / 2)}</span>
            <span>End</span>
          </div>
        </div>
      </SurfaceCard>

      {/* Main Chart */}
      <SurfaceCard title="" className="p-5 bg-background flex flex-col h-[400px]">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-sm font-semibold">Financial Projections</h3>
          <Badge variant="outline" className="text-[10px] uppercase">AI Simulated</Badge>
        </div>
        <div className="flex-1 w-full min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={projections} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-border/40" vertical={false} />
              <XAxis dataKey="month" stroke="currentColor" className="text-muted-foreground text-xs" tickLine={false} axisLine={false} />
              <YAxis 
                yAxisId="left" 
                stroke="currentColor" 
                className="text-muted-foreground text-xs" 
                tickLine={false} 
                axisLine={false}
                tickFormatter={(value) => `$${value/1000}k`}
              />
              <YAxis 
                yAxisId="right" 
                orientation="right" 
                stroke="currentColor" 
                className="text-muted-foreground text-xs" 
                tickLine={false} 
                axisLine={false}
                tickFormatter={(value) => `${value}%`}
              />
              <RechartsTooltip 
                contentStyle={{ borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'hsl(var(--background))' }}
                itemStyle={{ fontSize: '12px', fontWeight: 500 }}
                labelStyle={{ fontSize: '12px', color: 'hsl(var(--muted-foreground))', marginBottom: '4px' }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              
              {/* Highlight active replay area */}
              {replayMonth < projections.length && (
                <ReferenceLine x={`M${replayMonth}`} stroke="hsl(var(--primary))" strokeDasharray="3 3" />
              )}
              
              {turningPoints.filter(tp => parseInt(tp.month.replace('M', '')) <= replayMonth).map((tp, idx) => (
                <ReferenceLine 
                  key={idx} 
                  x={tp.month} 
                  yAxisId="left"
                  stroke={tp.type === 'positive' ? 'hsl(var(--primary))' : tp.type === 'negative' ? 'hsl(var(--destructive))' : 'hsl(var(--muted-foreground))'} 
                  strokeDasharray="3 3" 
                  label={{ position: 'top', value: tp.message, fill: 'currentColor', fontSize: 10, className: "fill-muted-foreground" }} 
                />
              ))}

              <Line 
                yAxisId="left"
                type="monotone" 
                dataKey="revenue" 
                name="Revenue"
                stroke="hsl(var(--primary))" 
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
              <Line 
                yAxisId="left"
                type="monotone" 
                dataKey="profit" 
                name="Profit"
                stroke="#10b981" 
                strokeWidth={2}
                dot={false}
              />
              <Line 
                yAxisId="right"
                type="monotone" 
                dataKey="churnRate" 
                name="Churn %"
                stroke="hsl(var(--destructive))" 
                strokeWidth={2}
                strokeDasharray="4 4"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </SurfaceCard>

      {/* AI Observations and Recommendations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SurfaceCard title="" className="p-5 bg-background h-full">
          <div className="flex items-center gap-2 mb-4 text-primary">
            <Lightbulb className="h-4 w-4" />
            <h4 className="text-sm font-semibold uppercase tracking-wider">Live AI Observations</h4>
          </div>
          <ul className="space-y-3">
            {aiObservations.map((obs, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary/60 mt-1.5 flex-none" />
                <span className="leading-relaxed">{obs}</span>
              </li>
            ))}
          </ul>
        </SurfaceCard>

        <SurfaceCard title="" className="p-5 bg-primary/5 border-primary/20 h-full">
          <div className="flex items-center gap-2 mb-4 text-primary">
            <Target className="h-4 w-4" />
            <h4 className="text-sm font-semibold uppercase tracking-wider">Live Recommendations</h4>
          </div>
          <ul className="space-y-3">
            {recommendations.map((rec, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-foreground font-medium">
                <span className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 flex-none" />
                <span className="leading-relaxed">{rec}</span>
              </li>
            ))}
          </ul>
        </SurfaceCard>
      </div>
    </div>
  );
}
