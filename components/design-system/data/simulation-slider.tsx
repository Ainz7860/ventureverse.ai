"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Slider } from "@/components/design-system/ui/slider";
import { Input } from "@/components/design-system/ui/input";
import { Label } from "@/components/design-system/ui/label";
import { Badge } from "@/components/design-system/ui/badge";

export type SimulationLeverConfig = {
  id: string;
  label: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  unit?: string;
  estimated?: boolean;
};

type SimulationSliderProps = {
  levers: SimulationLeverConfig[];
  onChange: (id: string, value: number) => void;
  className?: string;
};

export function SimulationSlider({ levers, onChange, className }: SimulationSliderProps) {
  return (
    <div className={cn("space-y-6", className)}>
      {levers.map((lever) => (
        <div key={lever.id} className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor={lever.id} className="text-sm font-medium">
              {lever.label}
            </Label>
            <div className="flex items-center gap-2">
              {lever.estimated ? <Badge variant="outline">Estimated</Badge> : null}
              <Input
                id={`${lever.id}-input`}
                type="number"
                className="h-8 w-24"
                min={lever.min}
                max={lever.max}
                step={lever.step ?? 1}
                value={lever.value}
                onChange={(e) => onChange(lever.id, Number(e.target.value))}
                aria-label={`${lever.label} value`}
              />
              {lever.unit ? <span className="text-caption text-muted-foreground">{lever.unit}</span> : null}
            </div>
          </div>
          <Slider
            id={lever.id}
            min={lever.min}
            max={lever.max}
            step={lever.step ?? 1}
            value={[lever.value]}
            onValueChange={([v]) => onChange(lever.id, v)}
            aria-label={lever.label}
          />
        </div>
      ))}
    </div>
  );
}
