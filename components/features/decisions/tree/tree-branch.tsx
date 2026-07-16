"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { type AIDecisionTreeNode } from "@/lib/ai/types";
import { TreeNode } from "./tree-node";
import { cn } from "@/lib/utils";

type TreeBranchProps = {
  data: AIDecisionTreeNode;
  activeNodeId: string | null;
  onNodeSelect: (id: string) => void;
  isLastChild?: boolean;
};

export function TreeBranch({ data, activeNodeId, onNodeSelect, isLastChild = false }: TreeBranchProps) {
  // Default to expanded for root and its direct children for a good initial view
  const [isExpanded, setIsExpanded] = useState(data.id === "root" || data.children.length > 0);
  const hasChildren = !!data.children && data.children.length > 0;
  const isActive = activeNodeId === data.id;

  // Render SVG connection lines between parent and children
  const renderConnections = () => {
    if (!hasChildren || !isExpanded) return null;
    
    // We draw a vertical line down from parent, then a horizontal line across children,
    // and then small vertical lines down to each child.
    // CSS layout handles this much easier with standard borders in a flex container, 
    // but we can use simple SVG for a clean bezier curve look or just border lines.
    // For simplicity and perfect alignment in responsive layouts, we'll use CSS borders in the child container.
    return null; 
  };

  return (
    <div className="flex flex-col items-center">
      <TreeNode
        node={data}
        isActive={isActive}
        isExpanded={isExpanded}
        hasChildren={hasChildren}
        onToggle={() => setIsExpanded(!isExpanded)}
        onSelect={() => onNodeSelect(data.id)}
      />

      <AnimatePresence>
        {hasChildren && isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0, scale: 0.95 }}
            animate={{ opacity: 1, height: "auto", scale: 1 }}
            exit={{ opacity: 0, height: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center"
          >
            {/* Vertical line from parent */}
            <div className="h-8 w-px bg-border" />
            
            {/* Horizontal connection bar and children */}
            <div className="flex relative">
              {/* Horizontal line spanning all children */}
              {data.children!.length > 1 && (
                <div 
                  className="absolute top-0 h-px bg-border"
                  style={{
                    left: `calc(100% / ${data.children!.length * 2})`,
                    right: `calc(100% / ${data.children!.length * 2})`
                  }}
                />
              )}
              
              {data.children!.map((child, index) => (
                <div key={child.id} className="flex flex-col items-center relative px-4">
                  {/* Vertical line down to child */}
                  <div className="h-8 w-px bg-border" />
                  <TreeBranch
                    data={child}
                    activeNodeId={activeNodeId}
                    onNodeSelect={onNodeSelect}
                    isLastChild={index === data.children!.length - 1}
                  />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
