"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Search, FolderGit2, Target, FileText, FileSearch, Library } from "lucide-react";
import { useProjectStore } from "@/stores/project-store";
import { useDecisionStore } from "@/stores/decision-store";
import { useDocumentStore } from "@/stores/document-store";
import { useResearchStore } from "@/stores/research-store";
import { useReportStore } from "@/stores/report-store";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/design-system/ui/command";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/design-system/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

export function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const { activeProjectId } = useProjectStore();
  const pid = activeProjectId || "";

  // Select raw arrays — calling getProject*() inside a selector creates new arrays
  // on every render, causing an infinite render loop.
  const allDecisions = useDecisionStore(state => state.hubDecisions);
  const allDocuments = useDocumentStore(state => state.documents);
  const allResearch = useResearchStore(state => state.history);
  const allReports = useReportStore(state => state.reports);

  const decisions = useMemo(
    () => allDecisions.filter(d => (d.projectId || "proj-default") === pid),
    [allDecisions, pid]
  );
  const documents = useMemo(
    () => allDocuments.filter(d => (d.projectId || "proj-default") === pid),
    [allDocuments, pid]
  );
  const research = useMemo(
    () => allResearch.filter(h => (h.projectId || "proj-default") === pid),
    [allResearch, pid]
  );
  const reports = useMemo(
    () => allReports.filter(r => (r.projectId || "proj-default") === pid),
    [allReports, pid]
  );

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = (command: () => void) => {
    setOpen(false);
    command();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="overflow-hidden p-0 shadow-lg">
        <VisuallyHidden>
          <DialogTitle>Global Search</DialogTitle>
          <DialogDescription>Search across all your projects, decisions, and documents.</DialogDescription>
        </VisuallyHidden>
        <Command className="flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground">
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
        
        {decisions.length > 0 && (
          <CommandGroup heading="Decisions">
            {decisions.map((decision) => (
              <CommandItem
                key={decision.id}
                value={`decision ${decision.title}`}
                onSelect={() => runCommand(() => router.push(decision.href))}
              >
                <Target className="mr-2 h-4 w-4 text-primary" />
                <span>{decision.title}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        )}

        {documents.length > 0 && (
          <>
            <div className="-mx-1 h-px bg-border" />
            <CommandGroup heading="Documents">
              {documents.map((doc) => (
                <CommandItem
                  key={doc.id}
                  value={`document ${doc.fileName}`}
                  onSelect={() => runCommand(() => router.push("/documents"))}
                >
                  <FileText className="mr-2 h-4 w-4 text-blue-500" />
                  <span>{doc.fileName}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </>
        )}

        {research.length > 0 && (
          <>
            <div className="-mx-1 h-px bg-border" />
            <CommandGroup heading="Research">
              {research.slice(0, 5).map((r) => (
                <CommandItem
                  key={r.id}
                  value={`research ${r.query}`}
                  onSelect={() => runCommand(() => router.push("/research"))}
                >
                  <FileSearch className="mr-2 h-4 w-4 text-amber-500" />
                  <span>{r.query}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </>
        )}

        {reports.length > 0 && (
          <>
            <div className="-mx-1 h-px bg-border" />
            <CommandGroup heading="Reports">
              {reports.map((report) => (
                <CommandItem
                  key={report.id}
                  value={`report ${report.title}`}
                  onSelect={() => runCommand(() => router.push(`/reports/${report.id}`))}
                >
                  <Library className="mr-2 h-4 w-4 text-purple-500" />
                  <span>{report.title}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </>
        )}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
