"use client";

import * as React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
} from "recharts";
import { cn } from "@/lib/utils";

type ChartContainerProps = {
  data: Record<string, unknown>[];
  type?: "bar" | "line";
  xKey: string;
  yKeys: { key: string; label: string; color?: string }[];
  title?: string;
  description?: string;
  showTable?: boolean;
  className?: string;
  height?: number;
};

export function ChartContainer({
  data,
  type = "bar",
  xKey,
  yKeys,
  title,
  description,
  showTable = true,
  className,
  height = 280,
}: ChartContainerProps) {
  const [tableView, setTableView] = React.useState(false);
  const colors = yKeys.map((k) => k.color ?? "hsl(var(--primary))");

  return (
    <div className={cn("rounded-lg border bg-card p-4", className)}>
      {title ? <h4 className="text-h3 font-semibold">{title}</h4> : null}
      {description ? <p className="mt-1 text-body-sm text-muted-foreground">{description}</p> : null}
      {showTable ? (
        <button
          type="button"
          className="mt-2 text-caption text-primary hover:underline"
          onClick={() => setTableView((v) => !v)}
        >
          {tableView ? "Show chart" : "Show data table"}
        </button>
      ) : null}
      {tableView ? (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b">
                <th className="py-2 pr-4">{xKey}</th>
                {yKeys.map((k) => (
                  <th key={k.key} className="py-2 pr-4">
                    {k.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr key={i} className="border-b border-border/50">
                  <td className="py-2 pr-4">{String(row[xKey])}</td>
                  {yKeys.map((k) => (
                    <td key={k.key} className="py-2 pr-4">
                      {String(row[k.key])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="mt-4" style={{ height }} role="img" aria-label={title ?? "Chart"}>
          <ResponsiveContainer width="100%" height="100%">
            {type === "bar" ? (
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey={xKey} className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  cursor={{ fill: "hsl(var(--muted)/0.5)" }}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    borderColor: "hsl(var(--border))",
                    borderRadius: "8px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    fontSize: "12px",
                    fontWeight: 500,
                  }}
                  itemStyle={{ color: "hsl(var(--foreground))" }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: "20px", fontSize: "12px" }} />
                {yKeys.map((k, i) => (
                  <Bar 
                    key={k.key} 
                    dataKey={k.key} 
                    name={k.label} 
                    fill={colors[i]} 
                    radius={[4, 4, 0, 0]}
                    isAnimationActive={true}
                    animationDuration={1500}
                    animationEasing="ease-out"
                  />
                ))}
              </BarChart>
            ) : (
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey={xKey} />
                <YAxis />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    borderColor: "hsl(var(--border))",
                    borderRadius: "8px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    fontSize: "12px",
                    fontWeight: 500,
                  }}
                  itemStyle={{ color: "hsl(var(--foreground))" }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: "20px", fontSize: "12px" }} />
                {yKeys.map((k, i) => (
                  <Line 
                    key={k.key} 
                    type="monotone" 
                    dataKey={k.key} 
                    name={k.label} 
                    stroke={colors[i]} 
                    strokeWidth={3}
                    dot={{ r: 4, strokeWidth: 2, fill: "hsl(var(--card))" }}
                    activeDot={{ r: 6, strokeWidth: 0 }}
                    isAnimationActive={true}
                    animationDuration={1500}
                    animationEasing="ease-out"
                  />
                ))}
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
