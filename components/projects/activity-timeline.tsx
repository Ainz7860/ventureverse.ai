"use client";

import { ActivityEvent } from "@/lib/projects/types";
import { formatDistanceToNow } from "date-fns";
import {
  FileText,
  Target,
  Search,
  Library,
  Presentation,
  Bot,
  FolderGit2,
} from "lucide-react";
import { motion } from "framer-motion";

const IconMap = {
  project_created: FolderGit2,
  project_edited: FolderGit2,
  decision_created: Target,
  document_uploaded: FileText,
  research_saved: Search,
  report_generated: Library,
  presentation_generated: Presentation,
  mentor_conversation: Bot,
};

const IconColors: Record<string, string> = {
  project_created: "215 100% 60%",
  project_edited: "215 100% 60%",
  decision_created: "268 90% 65%",
  document_uploaded: "173 90% 45%",
  research_saved: "35 100% 52%",
  report_generated: "152 80% 42%",
  presentation_generated: "268 90% 65%",
  mentor_conversation: "215 100% 60%",
};

const itemVariants = {
  hidden: { opacity: 0, x: -16, filter: "blur(6px)" },
  show: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 300, damping: 24 },
  },
};

export function ActivityTimeline({ items }: { items: ActivityEvent[] }) {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.08 } } }}
      className="relative space-y-1"
    >
      {/* Vertical line */}
      <div
        className="absolute left-4 top-4 bottom-4 w-px pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, hsl(var(--primary) / 0.3) 20%, hsl(var(--border)) 50%, hsl(var(--primary) / 0.2) 80%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {items.map((item) => {
        const Icon = IconMap[item.type as keyof typeof IconMap] || FolderGit2;
        const color = IconColors[item.type] || "215 100% 60%";
        return (
          <motion.div
            variants={itemVariants}
            key={item.id}
            className="group relative flex items-start gap-4 pl-0 pb-5"
          >
            {/* Icon bubble */}
            <div
              className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:scale-110"
              style={{
                background: `hsl(${color} / 0.1)`,
                border: `1px solid hsl(${color} / 0.25)`,
                boxShadow: `0 0 12px -4px hsl(${color} / 0.4)`,
              }}
            >
              <Icon
                className="h-4 w-4"
                style={{ color: `hsl(${color})` }}
                aria-hidden="true"
              />
            </div>

            {/* Content card */}
            <div
              className="flex-1 rounded-xl p-3.5 transition-all duration-300 group-hover:-translate-y-0.5"
              style={{
                background: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = `hsl(${color} / 0.3)`;
                (e.currentTarget as HTMLDivElement).style.boxShadow = `inset 0 1px 0 rgba(255,255,255,0.04), 0 0 20px -8px hsl(${color} / 0.25)`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = `hsl(var(--border))`;
                (e.currentTarget as HTMLDivElement).style.boxShadow = `inset 0 1px 0 rgba(255,255,255,0.03)`;
              }}
            >
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-sm font-semibold text-foreground leading-tight">
                  {item.title}
                </span>
                <span className="text-[11px] text-muted-foreground/70 font-medium ml-2 shrink-0">
                  {formatDistanceToNow(new Date(item.timestamp), { addSuffix: true })}
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
