"use client";

import { Search, Filter, SortDesc } from "lucide-react";
import { Input } from "@/components/design-system/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/design-system/ui/select";
import { cn } from "@/lib/utils";

type DecisionFiltersProps = {
  search: string;
  onSearchChange: (val: string) => void;
  statusFilter: string;
  onStatusChange: (val: string) => void;
  sort: string;
  onSortChange: (val: string) => void;
  className?: string;
};

export function DecisionFilters({
  search,
  onSearchChange,
  statusFilter,
  onStatusChange,
  sort,
  onSortChange,
  className,
}: DecisionFiltersProps) {
  return (
    <div className={cn("flex flex-col gap-4 md:flex-row md:items-center md:justify-between rounded-xl border bg-card p-4 shadow-sm", className)}>
      <div className="relative flex-1 md:max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search decisions by title..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9 h-10 rounded-lg border-primary/20 bg-background/50 focus-visible:ring-primary/30"
        />
      </div>
      
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="h-4 w-4 text-muted-foreground hidden sm:block" />
          <Select value={statusFilter} onValueChange={onStatusChange}>
            <SelectTrigger className="w-full sm:w-[160px] h-10 rounded-lg border-primary/20 bg-background/50">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="review">Needs Review</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <SortDesc className="h-4 w-4 text-muted-foreground hidden sm:block" />
          <Select value={sort} onValueChange={onSortChange}>
            <SelectTrigger className="w-full sm:w-[180px] h-10 rounded-lg border-primary/20 bg-background/50">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
              <SelectItem value="high_confidence">Highest Confidence</SelectItem>
              <SelectItem value="low_confidence">Lowest Confidence</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
