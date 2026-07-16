"use client";

import { CheckCircle, MessageSquare, AlertTriangle, Zap, Clock } from "lucide-react";
import { type TimelineEvent } from "@/lib/mock-data/workspace";

type BottomPanelProps = {
  events: TimelineEvent[];
};

const ICONS = {
  CheckCircle: <CheckCircle className="h-4 w-4 text-emerald-500" />,
  MessageSquare: <MessageSquare className="h-4 w-4 text-blue-500" />,
  AlertTriangle: <AlertTriangle className="h-4 w-4 text-destructive" />,
  Zap: <Zap className="h-4 w-4 text-primary" />,
};

export function BottomPanel({ events }: BottomPanelProps) {
  return (
    <div className="py-2">
      <div className="flex items-center gap-2 mb-4">
        <Clock className="h-4 w-4 text-muted-foreground" />
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Activity Timeline
        </h3>
      </div>
      
      <div className="relative space-y-4 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
        {events.map((event, idx) => {
          const isEven = idx % 2 === 0;
          
          return (
            <div key={event.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-muted/50 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10">
                {ICONS[event.icon]}
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] px-4 py-2 rounded-xl border bg-background shadow-sm">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-semibold">{event.title}</h4>
                  <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                    {new Date(event.timestamp).toLocaleDateString("en-US")}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{event.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
