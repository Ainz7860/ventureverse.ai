"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { FolderGit2, FileText, CheckCircle2, Bot, Target, AlertCircle, FileSearch, Library, TrendingUp, ArrowUpRight, Sparkles } from "lucide-react";
import { useProjectStore } from "@/stores/project-store";
import { useDecisionStore } from "@/stores/decision-store";
import { useDocumentStore } from "@/stores/document-store";
import { useResearchStore } from "@/stores/research-store";
import { useReportStore } from "@/stores/report-store";
import { useMentorStore } from "@/stores/mentor-store";
import { useCollaborationStore } from "@/stores/collaboration-store";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/design-system/ui/card";
import { Badge } from "@/components/design-system/ui/badge";
import { Separator } from "@/components/design-system/ui/separator";
import { AnimatedCounter } from "@/components/design-system/data/animated-counter";
import { ActivityTimeline } from "./activity-timeline";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 280, damping: 24, mass: 0.9 },
  },
};

const statCards = [
  { label: "Decisions", icon: CheckCircle2, color: "215 100% 60%", glowColor: "215 100% 60%" },
  { label: "Documents", icon: FileText, color: "173 90% 45%", glowColor: "173 90% 45%" },
  { label: "Research", icon: FileSearch, color: "268 90% 65%", glowColor: "268 90% 65%" },
  { label: "Reports", icon: Library, color: "35 100% 52%", glowColor: "35 100% 52%" },
  { label: "AI Mentor", icon: Bot, color: "152 80% 42%", glowColor: "152 80% 42%" },
];

export function ProjectDashboard() {
  const { projects, activeProjectId } = useProjectStore();
  const activeProject = projects.find((p) => p.id === activeProjectId);

  const allDecisions = useDecisionStore((state) => state.decisions);
  const allDocuments = useDocumentStore((state) => state.documents);
  const allResearch = useResearchStore((state) => state.history);
  const allReports = useReportStore((state) => state.reports);
  const allActivities = useCollaborationStore((state) => state.activities);
  const messageHistory = useMentorStore((state) => state.messageHistory);

  const decisions = useMemo(
    () => allDecisions.filter((d) => (d.projectId || "proj-default") === activeProjectId),
    [allDecisions, activeProjectId]
  );
  const documents = useMemo(
    () => allDocuments.filter((d) => (d.projectId || "proj-default") === activeProjectId),
    [allDocuments, activeProjectId]
  );
  const research = useMemo(
    () => allResearch.filter((h) => (h.projectId || "proj-default") === activeProjectId),
    [allResearch, activeProjectId]
  );
  const reports = useMemo(
    () => allReports.filter((r) => (r.projectId || "proj-default") === activeProjectId),
    [allReports, activeProjectId]
  );
  const activities = useMemo(
    () =>
      allActivities
        .filter((a) => a.projectId === activeProjectId)
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()),
    [allActivities, activeProjectId]
  );
  const mentorConvos = useMemo(
    () => Object.keys(messageHistory).filter((key) => key.startsWith(activeProjectId)).length,
    [messageHistory, activeProjectId]
  );

  const statsData = [decisions.length, documents.length, research.length, reports.length, mentorConvos];

  if (!activeProject) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
        className="flex h-[60vh] flex-col items-center justify-center text-center gap-4"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="relative"
        >
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: "radial-gradient(circle, hsl(var(--primary) / 0.2) 0%, transparent 70%)",
              filter: "blur(20px)",
            }}
            aria-hidden="true"
          />
          <div
            className="relative flex h-20 w-20 items-center justify-center rounded-2xl"
            style={{
              background: "linear-gradient(135deg, hsl(var(--primary) / 0.12), hsl(var(--brand-accent) / 0.08))",
              border: "1px solid hsl(var(--primary) / 0.2)",
              boxShadow: "0 0 30px -8px hsl(var(--primary) / 0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
            }}
          >
            <FolderGit2 className="h-9 w-9 text-primary" />
          </div>
        </motion.div>
        <h2 className="text-xl font-semibold text-foreground">No Project Selected</h2>
        <p className="text-muted-foreground max-w-sm leading-relaxed">
          Create or select a project from the top navigation to view its dashboard.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-8"
    >
      {/* ── Hero Header ── */}
      <motion.div variants={itemVariants}>
        <div
          className="relative rounded-2xl overflow-hidden p-6"
          style={{
            background: "linear-gradient(135deg, hsl(var(--card)) 0%, hsl(var(--primary) / 0.06) 100%)",
            border: "1px solid hsl(var(--border))",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05)",
          }}
        >
          {/* Top glow line */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{ background: "linear-gradient(90deg, transparent 0%, hsl(var(--primary) / 0.5) 50%, transparent 100%)" }}
            aria-hidden="true"
          />
          {/* Background radial */}
          <div
            className="absolute top-0 right-0 w-64 h-64 pointer-events-none"
            style={{
              background: "radial-gradient(circle at top right, hsl(var(--primary) / 0.08) 0%, transparent 60%)",
            }}
            aria-hidden="true"
          />

          <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="flex items-center gap-3 mb-1.5">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-lg"
                  style={{
                    background: "hsl(var(--primary) / 0.12)",
                    border: "1px solid hsl(var(--primary) / 0.25)",
                  }}
                >
                  <Sparkles className="h-4 w-4 text-primary" />
                </div>
                <h1 className="text-3xl font-bold tracking-tight text-gradient-primary">
                  {activeProject.name}
                </h1>
                <Badge
                  variant={activeProject.status === "active" ? "default" : "secondary"}
                  className="text-[10px] uppercase tracking-widest font-semibold"
                  style={
                    activeProject.status === "active"
                      ? {
                          background: "hsl(var(--primary) / 0.15)",
                          color: "hsl(var(--primary))",
                          border: "1px solid hsl(var(--primary) / 0.25)",
                        }
                      : undefined
                  }
                >
                  {activeProject.status}
                </Badge>
              </div>
              {activeProject.description && (
                <p className="text-muted-foreground text-sm leading-relaxed max-w-lg">
                  {activeProject.description}
                </p>
              )}
            </div>

            <div className="flex gap-6 text-sm text-muted-foreground shrink-0">
              <div className="text-right">
                <p className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground/60 mb-0.5">Created</p>
                <p className="font-medium text-foreground">{format(new Date(activeProject.createdAt), "MMM d, yyyy")}</p>
              </div>
              <div className="text-right">
                <p className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground/60 mb-0.5">Updated</p>
                <p className="font-medium text-foreground">{format(new Date(activeProject.updatedAt), "MMM d, yyyy")}</p>
              </div>
              {activeProject.owner && (
                <div className="text-right">
                  <p className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground/60 mb-0.5">Owner</p>
                  <p className="font-medium text-foreground">{activeProject.owner}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── Goals Card ── */}
      {activeProject.goals && activeProject.goals.length > 0 && (
        <motion.div variants={itemVariants}>
          <div
            className="rounded-xl p-4 relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, hsl(var(--primary) / 0.08) 0%, hsl(var(--brand-accent) / 0.05) 100%)",
              border: "1px solid hsl(var(--primary) / 0.2)",
            }}
          >
            <div className="flex items-center gap-2 mb-3">
              <Target className="h-4 w-4 text-primary" />
              <p className="text-sm font-semibold text-foreground">Business Goals</p>
            </div>
            <ul className="space-y-1.5">
              {activeProject.goals.map((goal, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary/60 shrink-0" />
                  {goal}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      )}

      {/* ── Stats Grid ── */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {statCards.map((stat, i) => (
          <motion.div
            key={stat.label}
            className="glow-card group cursor-default p-4"
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            {/* Card content above ::after pseudo */}
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-3">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: `hsl(${stat.color} / 0.12)`,
                    border: `1px solid hsl(${stat.color} / 0.25)`,
                    boxShadow: `0 0 12px -4px hsl(${stat.color} / 0.4)`,
                  }}
                >
                  <stat.icon
                    className="h-4 w-4 transition-colors"
                    style={{ color: `hsl(${stat.color})` }}
                  />
                </div>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-muted-foreground/30 transition-all duration-300 group-hover:text-primary/60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
              <div
                className="text-3xl font-bold tracking-tight mb-0.5"
                style={{ color: `hsl(${stat.color})` }}
              >
                <AnimatedCounter value={statsData[i]} />
              </div>
              <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* ── Separator ── */}
      <motion.div variants={itemVariants}>
        <div
          className="h-px w-full"
          style={{
            background: "linear-gradient(90deg, transparent, hsl(var(--border)), transparent)",
          }}
        />
      </motion.div>

      {/* ── Activity + Insights grid ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Activity Feed */}
        <motion.div variants={itemVariants} className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            <h2 className="text-base font-semibold tracking-tight">Recent Activity</h2>
          </div>
          {activities.length > 0 ? (
            <ActivityTimeline items={activities} />
          ) : (
            <div
              className="flex flex-col items-center justify-center rounded-xl border border-dashed py-14 text-center"
              style={{ borderColor: "hsl(var(--border))", background: "hsl(var(--card) / 0.5)" }}
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="mb-3 flex h-12 w-12 items-center justify-center rounded-full"
                style={{
                  background: "hsl(var(--primary) / 0.08)",
                  border: "1px solid hsl(var(--primary) / 0.15)",
                }}
              >
                <TrendingUp className="h-5 w-5 text-primary/60" />
              </motion.div>
              <p className="text-sm text-muted-foreground">No recent activity yet.</p>
              <p className="text-xs text-muted-foreground/60 mt-1">Start by creating a decision or uploading a document.</p>
            </div>
          )}
        </motion.div>

        {/* Insights Panel */}
        <motion.div variants={itemVariants} className="space-y-4">
          <div
            className="rounded-xl overflow-hidden"
            style={{
              background: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)",
            }}
          >
            {/* Panel header */}
            <div
              className="p-4 border-b relative"
              style={{
                borderColor: "hsl(var(--border))",
                background: "linear-gradient(135deg, hsl(var(--primary) / 0.06), transparent)",
              }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: "linear-gradient(90deg, transparent, hsl(var(--primary) / 0.4), transparent)" }}
                aria-hidden="true"
              />
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4" style={{ color: "hsl(var(--warning))" }} />
                <h3 className="text-sm font-semibold">Project Insights</h3>
              </div>
            </div>

            <div className="p-4 space-y-5">
              {/* Health Bar */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Project Health</p>
                  <span className="text-sm font-bold" style={{ color: "hsl(var(--success))" }}>75%</span>
                </div>
                <div
                  className="h-1.5 w-full rounded-full overflow-hidden"
                  style={{ background: "hsl(var(--muted))" }}
                >
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      background: "linear-gradient(90deg, hsl(var(--success)), hsl(var(--primary)))",
                      boxShadow: "0 0 8px hsl(var(--success) / 0.5)",
                    }}
                    initial={{ width: 0 }}
                    animate={{ width: "75%" }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
                  />
                </div>
              </div>

              {/* Next Steps */}
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Recommended Actions</p>
                <ul className="space-y-2.5">
                  {[
                    { text: "Frame a decision for Q4 targets", color: "var(--primary)" },
                    { text: "Upload financials to document library", color: "173 90% 45%" },
                    { text: "Run market research on competitors", color: "268 90% 65%" },
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                        style={{
                          background: typeof step.color === "string" && step.color.startsWith("var")
                            ? `hsl(${step.color})`
                            : `hsl(${step.color})`,
                        }}
                      />
                      <span className="text-muted-foreground leading-snug">{step.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
