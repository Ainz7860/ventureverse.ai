import { DocumentMetadata } from "@/lib/documents/processing";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/design-system/ui/sheet";
import { Badge } from "@/components/design-system/ui/badge";
import { ScrollArea } from "@/components/design-system/ui/scroll-area";
import { formatDistanceToNow } from "date-fns";
import { FileText, Tag, Folder, Hash, Brain, Zap, Target, AlertTriangle } from "lucide-react";
import { Separator } from "@/components/design-system/ui/separator";

interface KnowledgeInspectorProps {
  document: DocumentMetadata | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function KnowledgeInspector({ document, open, onOpenChange }: KnowledgeInspectorProps) {
  if (!document) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-md w-full overflow-hidden flex flex-col p-0">
        <div className="p-6 pb-4">
          <SheetHeader>
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <FileText className="h-4 w-4" />
              <span className="text-xs font-medium uppercase tracking-wider">{document.fileType.split("/").pop() || "Document"}</span>
            </div>
            <SheetTitle className="text-xl leading-tight">{document.fileName}</SheetTitle>
            <SheetDescription>
              Uploaded {formatDistanceToNow(new Date(document.uploadTime), { addSuffix: true })}
            </SheetDescription>
          </SheetHeader>
          
          <div className="flex flex-wrap gap-2 mt-4">
            {document.status === "ready" ? (
              <Badge variant="default" className="bg-green-500/15 text-green-700 hover:bg-green-500/25 dark:text-green-400">Indexed</Badge>
            ) : (
              <Badge variant="secondary">{document.status}</Badge>
            )}
            
            {document.category && (
              <Badge variant="outline" className="gap-1 bg-background">
                <Folder className="h-3 w-3" /> {document.category}
              </Badge>
            )}

            {document.wordCount && (
              <Badge variant="secondary" className="gap-1">
                <Hash className="h-3 w-3" /> {document.wordCount.toLocaleString()} words
              </Badge>
            )}
            
            {document.chunks?.length > 0 && (
              <Badge variant="secondary" className="gap-1">
                <Brain className="h-3 w-3" /> {document.chunks.length} chunks
              </Badge>
            )}
          </div>
          
          {document.tags && document.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-3">
              {document.tags.map(tag => (
                <Badge key={tag} variant="secondary" className="text-[10px] h-5 bg-muted/50 px-1.5 gap-1">
                  <Tag className="h-2.5 w-2.5 text-muted-foreground" /> {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>

        <Separator />

        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6 pb-8">
            {document.aiSummary ? (
              <>
                <section>
                  <h3 className="text-sm font-semibold flex items-center gap-2 mb-2 text-primary">
                    <Zap className="h-4 w-4" /> AI Executive Summary
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {document.aiSummary.detailedSummary}
                  </p>
                </section>

                <section>
                  <h3 className="text-sm font-semibold flex items-center gap-2 mb-2 text-blue-500">
                    <Target className="h-4 w-4" /> Key Insights
                  </h3>
                  <ul className="space-y-2">
                    {document.aiSummary.keyInsights.map((insight, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex gap-2">
                        <span className="text-blue-500/50 mt-0.5">•</span>
                        <span>{insight}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {(document.aiSummary.keyRisks?.length > 0) && (
                  <section>
                    <h3 className="text-sm font-semibold flex items-center gap-2 mb-2 text-amber-500">
                      <AlertTriangle className="h-4 w-4" /> Identified Risks
                    </h3>
                    <ul className="space-y-2">
                      {document.aiSummary.keyRisks.map((risk, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex gap-2">
                          <span className="text-amber-500/50 mt-0.5">•</span>
                          <span>{risk}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {Object.keys(document.aiSummary.importantNumbers || {}).length > 0 && (
                  <section>
                    <h3 className="text-sm font-semibold mb-3">Important Metrics</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {Object.entries(document.aiSummary.importantNumbers).map(([label, value]) => (
                        <div key={label} className="bg-muted/30 p-3 rounded-lg border border-border/50">
                          <p className="text-xs text-muted-foreground mb-1 truncate" title={label}>{label}</p>
                          <p className="text-lg font-semibold truncate" title={value as string}>{value as string}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Brain className="h-10 w-10 text-muted-foreground/30 mb-3" />
                <h3 className="font-medium">No AI Analysis</h3>
                <p className="text-sm text-muted-foreground mt-1 max-w-[250px]">
                  This document hasn&apos;t been analyzed by the Knowledge Engine yet.
                </p>
              </div>
            )}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
