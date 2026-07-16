"use client";

import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import { AlertTriangle, ShieldCheck } from "lucide-react";

type RiskConfidenceMetersProps = {
  riskLevel: 'Very Low' | 'Low' | 'Moderate' | 'High' | 'Critical';
  confidenceScore: number;
  confidenceReason: string;
};

export function RiskConfidenceMeters({ riskLevel, confidenceScore, confidenceReason }: RiskConfidenceMetersProps) {
  const getRiskColor = (level: string) => {
    switch (level) {
      case 'Very Low': return 'bg-emerald-500';
      case 'Low': return 'bg-emerald-400';
      case 'Moderate': return 'bg-amber-500';
      case 'High': return 'bg-orange-500';
      case 'Critical': return 'bg-destructive';
      default: return 'bg-muted';
    }
  };

  const getRiskPercentage = (level: string) => {
    switch (level) {
      case 'Very Low': return 10;
      case 'Low': return 30;
      case 'Moderate': return 50;
      case 'High': return 80;
      case 'Critical': return 100;
      default: return 0;
    }
  };

  return (
    <div className="space-y-4">
      {/* Risk Meter */}
      <SurfaceCard title="" className="p-4 bg-background">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <AlertTriangle className={`h-4 w-4 ${
              riskLevel === 'Critical' || riskLevel === 'High' ? 'text-destructive' : 'text-amber-500'
            }`} />
            <h3 className="text-sm font-semibold">Business Risk</h3>
          </div>
          <span className="text-xs font-bold uppercase tracking-wider">{riskLevel}</span>
        </div>
        <div className="h-2 w-full bg-muted overflow-hidden rounded-full">
          <div 
            className={`h-full ${getRiskColor(riskLevel)} rounded-full transition-all duration-500`}
            style={{ width: `${getRiskPercentage(riskLevel)}%` }}
          />
        </div>
      </SurfaceCard>

      {/* Confidence Meter */}
      <SurfaceCard title="" className="p-4 bg-background">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-semibold">AI Confidence</h3>
          </div>
          <span className="text-xs font-bold text-primary">{confidenceScore}%</span>
        </div>
        <div className="h-2 w-full bg-muted overflow-hidden rounded-full mb-3">
          <div 
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${confidenceScore}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          {confidenceReason}
        </p>
      </SurfaceCard>
    </div>
  );
}
