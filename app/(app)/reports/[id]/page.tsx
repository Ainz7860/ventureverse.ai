"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useReportStore } from "@/stores/report-store";
import { Button } from "@/components/design-system/ui/button";
import { Badge } from "@/components/design-system/ui/badge";
import { ChevronLeft, FileDown, Presentation, FileText, Trash2, Edit2, Check, X } from "lucide-react";
import { format } from "date-fns";
import { ReportViewer } from "@/components/reports/report-viewer";
import { PresentationViewer } from "@/components/reports/presentation-viewer";
import { Input } from "@/components/design-system/ui/input";
import { toast } from "sonner";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/design-system/ui/dropdown-menu";

export default function ReportDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { reports, deleteReport, updateReport } = useReportStore();
  
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  
  const report = reports.find(r => r.id === params.id);

  useEffect(() => {
    if (report) {
      setEditTitle(report.title);
    }
  }, [report]);

  if (!report) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
        <h2 className="text-2xl font-bold">Report not found</h2>
        <p className="text-muted-foreground">The report you&apos;re looking for doesn&apos;t exist or has been deleted.</p>
        <Button onClick={() => router.push("/reports")}>Back to Reports</Button>
      </div>
    );
  }

  const handleSaveTitle = () => {
    if (editTitle.trim()) {
      updateReport(report.id, { title: editTitle.trim() });
      toast.success("Title updated");
    }
    setIsEditingTitle(false);
  };

  const handleExport = (format: "txt" | "md" | "json") => {
    try {
      let content = "";
      let filename = `${report.title.replace(/\s+/g, "_").toLowerCase()}`;

      if (report.format === "document" && report.content.markdown) {
        content = report.content.markdown;
        filename += format === "md" ? ".md" : ".txt";
      } else if (report.format === "presentation" && report.content.slides) {
        if (format === "json") {
          content = JSON.stringify(report.content.slides, null, 2);
          filename += ".json";
        } else {
          content = report.content.slides.map(s => 
            `## ${s.title}\n\n${s.bullets.map(b => `- ${b}`).join("\n")}\n\n**Notes:** ${s.speakerNotes}\n\n**Visuals:** ${s.recommendedVisuals}\n`
          ).join("\n---\n\n");
          filename += format === "md" ? "_slides.md" : "_slides.txt";
        }
      }

      const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      toast.success(`Exported as ${format.toUpperCase()}`);
    } catch (e) {
      toast.error("Failed to export report");
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center text-sm text-muted-foreground hover:text-foreground cursor-pointer transition-colors" onClick={() => router.push("/reports")}>
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to Library
      </div>

      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="capitalize text-xs">
              {report.format === "presentation" ? <Presentation className="w-3 h-3 mr-1" /> : <FileText className="w-3 h-3 mr-1" />}
              {report.format}
            </Badge>
            <span className="text-sm text-muted-foreground">Generated {format(new Date(report.createdAt), "MMM d, yyyy 'at' h:mm a")}</span>
          </div>
          
          {isEditingTitle ? (
            <div className="flex items-center gap-2 max-w-md mt-2">
              <Input 
                value={editTitle} 
                onChange={(e) => setEditTitle(e.target.value)} 
                className="text-2xl font-bold h-12"
                autoFocus
                onKeyDown={(e) => e.key === "Enter" && handleSaveTitle()}
              />
              <Button size="icon" variant="ghost" onClick={handleSaveTitle} className="text-green-500 hover:text-green-600 hover:bg-green-500/10"><Check className="w-5 h-5"/></Button>
              <Button size="icon" variant="ghost" onClick={() => setIsEditingTitle(false)} className="text-muted-foreground"><X className="w-5 h-5"/></Button>
            </div>
          ) : (
            <div className="flex items-center gap-3 group mt-2">
              <h1 className="text-3xl font-bold tracking-tight">{report.title}</h1>
              <Button size="icon" variant="ghost" className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 text-muted-foreground" onClick={() => setIsEditingTitle(true)}>
                <Edit2 className="w-4 h-4" />
              </Button>
            </div>
          )}
          
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground pt-1">
            <span><strong>Type:</strong> {report.type}</span>
            <span><strong>Style:</strong> {report.style}</span>
            {report.audience && <span><strong>Audience:</strong> {report.audience}</span>}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" className="gap-2">
                <FileDown className="w-4 h-4" /> Export
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => handleExport("md")}>
                Export as Markdown (.md)
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleExport("txt")}>
                Export as Text (.txt)
              </DropdownMenuItem>
              {report.format === "presentation" && (
                <DropdownMenuItem onClick={() => handleExport("json")}>
                  Export Raw Slides (.json)
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
          
          <Button variant="destructive" className="gap-2" onClick={() => {
            deleteReport(report.id);
            toast.success("Report deleted");
            router.push("/reports");
          }}>
            <Trash2 className="w-4 h-4" /> Delete
          </Button>
        </div>
      </div>

      <div className="bg-card border rounded-xl p-8 md:p-12 shadow-sm min-h-[600px]">
        {report.format === "document" && report.content.markdown && (
          <ReportViewer content={report.content.markdown} />
        )}
        
        {report.format === "presentation" && report.content.slides && (
          <PresentationViewer slides={report.content.slides} />
        )}
      </div>
    </div>
  );
}
