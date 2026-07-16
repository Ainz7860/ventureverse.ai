"use client";

import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export type DecisionTreeNodeData = {
  id: string;
  label: string;
  description?: string;
  children?: DecisionTreeNodeData[];
  sensitive?: boolean;
  active?: boolean;
};

type DecisionTreeNodeProps = {
  node: DecisionTreeNodeData;
  depth?: number;
  expanded?: boolean;
  onToggle?: (id: string) => void;
  onSelect?: (id: string) => void;
  listView?: boolean;
};

export function DecisionTreeNode({
  node,
  depth = 0,
  expanded = false,
  onToggle,
  onSelect,
  listView = false,
}: DecisionTreeNodeProps) {
  const hasChildren = !!node.children?.length;

  return (
    <div className={cn(!listView && depth > 0 && "ml-4 border-l border-border pl-4")}>
      <button
        type="button"
        className={cn(
          "flex w-full items-start gap-2 rounded-md p-3 text-left transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          node.active && "bg-primary/5 ring-1 ring-primary/20",
        )}
        onClick={() => {
          onSelect?.(node.id);
          if (hasChildren) onToggle?.(node.id);
        }}
        aria-expanded={hasChildren ? expanded : undefined}
      >
        {hasChildren ? (
          expanded ? (
            <ChevronDown className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <ChevronRight className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          )
        ) : (
          <span className="w-4 shrink-0" aria-hidden="true" />
        )}
        <span className="flex-1">
          <span className="text-sm font-medium">{node.label}</span>
          {node.sensitive ? (
            <span className="ml-2 text-caption text-warning">High sensitivity</span>
          ) : null}
          {node.description && expanded ? (
            <p className="mt-1 text-body-sm text-muted-foreground">{node.description}</p>
          ) : null}
        </span>
      </button>
      <AnimatePresence>
        {expanded && hasChildren ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            {node.children!.map((child) => (
              <DecisionTreeNode
                key={child.id}
                node={child}
                depth={depth + 1}
                listView={listView}
                onToggle={onToggle}
                onSelect={onSelect}
              />
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
