"use client";

import { 
  ArrowLeft, 
  Save, 
  Share, 
  Download, 
  Undo, 
  Redo, 
  MoreHorizontal,
  GitBranch,
  BarChart2,
  FlaskConical,
  FileText
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/design-system/ui/button";
import { Badge } from "@/components/design-system/ui/badge";
import { cn } from "@/lib/utils";

type WorkspaceToolbarProps = {
  title: string;
  status: string;
  decisionId: string;
};

const NAV_TABS = [
  { label: "Frame", href: "frame", icon: FileText },
  { label: "Strategies", href: "strategies", icon: BarChart2 },
  { label: "Decision Tree", href: "tree", icon: GitBranch },
  { label: "Simulation", href: "simulation", icon: FlaskConical },
];

export function WorkspaceToolbar({ title, status, decisionId }: WorkspaceToolbarProps) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col border-b bg-card">
      {/* Top Row: Back + Title + Actions */}
      <div className="flex h-14 items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild className="h-8 w-8 text-muted-foreground hover:text-foreground">
            <Link href="/decisions">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div className="flex items-center gap-3">
            <h1 className="text-sm font-semibold truncate max-w-[160px] sm:max-w-sm">
              {title}
            </h1>
            <Badge variant={status === "in_progress" ? "default" : "secondary"} className="hidden sm:inline-flex">
              {status.replace("_", " ")}
            </Badge>
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <div className="hidden items-center gap-1 border-r pr-2 mr-1 sm:flex">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" title="Undo">
              <Undo className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" title="Redo">
              <Redo className="h-4 w-4" />
            </Button>
          </div>

          <Button variant="secondary" size="sm" className="hidden sm:flex h-8 gap-2">
            <Download className="h-3.5 w-3.5" />
            <span>Export</span>
          </Button>
          <Button variant="secondary" size="sm" className="hidden sm:flex h-8 gap-2">
            <Share className="h-3.5 w-3.5" />
            <span>Share</span>
          </Button>
          <Button size="sm" className="h-8 gap-2">
            <Save className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Save</span>
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 sm:hidden">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Nav Tabs Row */}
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
    </div>
  );
}

