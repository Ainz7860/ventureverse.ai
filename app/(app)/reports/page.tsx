"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useReportStore } from "@/stores/report-store";
import { useProjectStore } from "@/stores/project-store";
import { ReportType, ReportFormat, ReportStyle, ReportGenerationOptions } from "@/lib/reports/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/design-system/ui/card";
import { Button } from "@/components/design-system/ui/button";
import { Input } from "@/components/design-system/ui/input";
import { Badge } from "@/components/design-system/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/design-system/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/design-system/ui/dialog";
import { Label } from "@/components/design-system/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/design-system/ui/select";
import { FileText, Loader2, Plus, Presentation, Star, MoreVertical, Trash2, Copy, Archive, FileDown, Search, Filter } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/design-system/ui/dropdown-menu";
import { format } from "date-fns";
import { toast } from "sonner";
import { useDecisionStore } from "@/stores/decision-store";
import { useDocumentStore } from "@/stores/document-store";
import { useResearchStore } from "@/stores/research-store";

export default function ReportsPage() {
  const router = useRouter();
  const { toggleFavorite, toggleArchive, deleteReport, duplicateReport, addReport } = useReportStore();
  const { activeProjectId } = useProjectStore();
  const allReports = useReportStore((state) => state.reports);
  const reports = useMemo(
    () => allReports.filter(r => (r.projectId || "proj-default") === activeProjectId),
    [allReports, activeProjectId]
  );
  const decisions = useDecisionStore(state => state.decisions);
  const { documents } = useDocumentStore();
  const { history, getCachedResult } = useResearchStore();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "favorites" | "presentations" | "documents">("all");
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [newReportOptions, setNewReportOptions] = useState<ReportGenerationOptions>({
    type: "Executive Summary",
    style: "Consulting Style",
    includeDecision: true,
    includeDocuments: true,
    includeResearch: true,
  });

  const filteredReports = reports.filter(r => !r.isArchived)
    .filter(r => r.title.toLowerCase().includes(searchQuery.toLowerCase()) || r.type.toLowerCase().includes(searchQuery.toLowerCase()))
    .filter(r => {
      if (filter === "favorites") return r.isFavorite;
      if (filter === "presentations") return r.format === "presentation";
      if (filter === "documents") return r.format === "document";
      return true;
    });

  const handleGenerate = async () => {
    try {
      setIsGenerating(true);
      toast.loading("Generating your report...", { id: "generate-report" });

      const currentDecision = decisions.length > 0 ? decisions[0] : null;
      const readyDocs = documents.filter(d => d.status === "ready").map(d => `Document: ${d.fileName}\n${d.extractedText}`).join("\n\n");
      const recentResearches = history.slice(0, 5).map(h => getCachedResult(h.query)).filter(Boolean);
      const researchContext = recentResearches.map(r => `Source: ${r!.query}\nSummary: ${r!.summary}`).join("\n\n");

      const response = await fetch("/api/v1/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          options: newReportOptions,
          contextData: {
            decision: newReportOptions.includeDecision ? currentDecision : undefined,
            documents: newReportOptions.includeDocuments ? readyDocs : undefined,
            research: newReportOptions.includeResearch ? researchContext : undefined,
          }
        })
      });

      if (!response.ok) throw new Error("Failed to generate report");
      
      const result = await response.json();
      
      const isPresentation = newReportOptions.type.includes("Deck") || newReportOptions.type.includes("Pitch") || newReportOptions.type.includes("Presentation");
      
      const newReport = {
        id: (typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).substring(2)),
        title: `${newReportOptions.type}`,
        type: newReportOptions.type,
        format: isPresentation ? "presentation" as const : "document" as const,
        style: newReportOptions.style,
        audience: newReportOptions.audience,
        content: result,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        generatedBy: "AI Mentor",
        isFavorite: false,
        isArchived: false,
      };

      addReport(newReport);
      toast.success("Report generated successfully!", { id: "generate-report" });
      router.push(`/reports/${newReport.id}`);
    } catch (e: any) {
      toast.error(e.message || "Failed to generate report", { id: "generate-report" });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Report Library</h1>
          <p className="text-muted-foreground mt-1">Generate and manage consultant-quality business reports.</p>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button className="shrink-0 gap-2">
              <Plus className="w-4 h-4" /> New Report
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Generate New Report</DialogTitle>
              <DialogDescription>
                Select the parameters for your AI-generated report or presentation.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-4">
              <div className="space-y-2">
                <Label>Report Type</Label>
                <Select 
                  value={newReportOptions.type} 
                  onValueChange={(val) => setNewReportOptions(prev => ({ ...prev, type: val as ReportType }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select type..." />
                  </SelectTrigger>
                  <SelectContent className="max-h-[300px]">
                    <SelectItem value="Executive Summary">Executive Summary</SelectItem>
                    <SelectItem value="SWOT Analysis">SWOT Analysis</SelectItem>
                    <SelectItem value="Business Plan">Business Plan</SelectItem>
                    <SelectItem value="Market Analysis">Market Analysis</SelectItem>
                    <SelectItem value="Competitor Analysis">Competitor Analysis</SelectItem>
                    <SelectItem value="Go-To-Market Strategy">Go-To-Market Strategy</SelectItem>
                    <SelectItem value="Investor Pitch">Investor Pitch Document</SelectItem>
                    <SelectItem value="Executive Deck">Executive Deck (Presentation)</SelectItem>
                    <SelectItem value="Investor Deck">Investor Deck (Presentation)</SelectItem>
                    <SelectItem value="Startup Pitch">Startup Pitch (Presentation)</SelectItem>
                    <SelectItem value="Custom Report">Custom Report</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Writing Style</Label>
                <Select 
                  value={newReportOptions.style} 
                  onValueChange={(val) => setNewReportOptions(prev => ({ ...prev, style: val as ReportStyle }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select style..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Consulting Style">Consulting Style (McKinsey/Bain)</SelectItem>
                    <SelectItem value="Executive Style">Executive Style (Direct & Concise)</SelectItem>
                    <SelectItem value="Investor Style">Investor Style (ROI focused)</SelectItem>
                    <SelectItem value="Startup Style">Startup Style (Visionary & Agile)</SelectItem>
                    <SelectItem value="Technical Style">Technical Style</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Target Audience (Optional)</Label>
                <Input 
                  placeholder="e.g. Seed Investors, Board of Directors, Internal Team" 
                  value={newReportOptions.audience || ""}
                  onChange={(e) => setNewReportOptions(prev => ({ ...prev, audience: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label>Custom Instructions (Optional)</Label>
                <Input 
                  placeholder="Focus heavily on the Q3 revenue targets..." 
                  value={newReportOptions.customInstructions || ""}
                  onChange={(e) => setNewReportOptions(prev => ({ ...prev, customInstructions: e.target.value }))}
                />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleGenerate} disabled={isGenerating} className="w-full">
                {isGenerating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <FileText className="w-4 h-4 mr-2" />}
                {isGenerating ? "Synthesizing Context & Generating..." : "Generate Report"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search reports..." 
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <Tabs value={filter} onValueChange={(val: any) => setFilter(val)} className="w-full sm:w-auto">
          <TabsList className="w-full sm:w-auto">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="presentations">Presentations</TabsTrigger>
            <TabsTrigger value="favorites">Favorites</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {filteredReports.length === 0 ? (
        <Card className="border-dashed bg-muted/30">
          <CardContent className="flex flex-col items-center justify-center p-12 text-center">
            <FileText className="h-12 w-12 text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-medium">No reports found</h3>
            <p className="text-sm text-muted-foreground mt-1 max-w-sm">
              {searchQuery ? "Try adjusting your search or filters." : "You haven't generated any reports yet. Click 'New Report' to get started."}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredReports.map(report => (
            <Card key={report.id} className="flex flex-col hover:border-primary/50 transition-colors group">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start gap-2">
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-base truncate cursor-pointer hover:text-primary transition-colors" onClick={() => router.push(`/reports/${report.id}`)}>
                      {report.title}
                    </CardTitle>
                    <CardDescription className="truncate mt-1">
                      {format(new Date(report.createdAt), "MMM d, yyyy")}
                    </CardDescription>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 -mt-2 -mr-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => router.push(`/reports/${report.id}`)}>
                        <FileText className="w-4 h-4 mr-2" /> Open
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => toggleFavorite(report.id)}>
                        <Star className={`w-4 h-4 mr-2 ${report.isFavorite ? "fill-primary text-primary" : ""}`} /> 
                        {report.isFavorite ? "Unfavorite" : "Favorite"}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => duplicateReport(report.id)}>
                        <Copy className="w-4 h-4 mr-2" /> Duplicate
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => toggleArchive(report.id)}>
                        <Archive className="w-4 h-4 mr-2" /> Archive
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => deleteReport(report.id)}>
                        <Trash2 className="w-4 h-4 mr-2" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between">
                <div className="flex gap-2 mb-4">
                  <Badge variant="secondary" className="capitalize text-xs">
                    {report.format === "presentation" ? <Presentation className="w-3 h-3 mr-1" /> : <FileText className="w-3 h-3 mr-1" />}
                    {report.format}
                  </Badge>
                  {report.isFavorite && (
                    <Badge variant="secondary" className="text-primary border-primary/30">
                      <Star className="w-3 h-3 fill-primary mr-1" />
                      Favorite
                    </Badge>
                  )}
                </div>
                
                <Button variant="secondary" className="w-full text-xs" onClick={() => router.push(`/reports/${report.id}`)}>
                  View {report.format === "presentation" ? "Deck" : "Report"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
