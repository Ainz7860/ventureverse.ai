"use client";

import { useState } from "react";
import { Plus, GripVertical, FileText, Lightbulb, HelpCircle, AlertTriangle, TrendingUp } from "lucide-react";
import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import { Button } from "@/components/design-system/ui/button";
import { Textarea } from "@/components/design-system/ui/textarea";
import { type WorkspaceData, type WorkspaceNote } from "@/lib/mock-data/workspace";
import { cn } from "@/lib/utils";

type CenterPanelProps = {
  data: WorkspaceData;
};

const NOTE_TYPES = [
  { id: "note", label: "Note", icon: FileText, color: "text-blue-500", bg: "bg-blue-500/10" },
  { id: "assumption", label: "Assumption", icon: Lightbulb, color: "text-amber-500", bg: "bg-amber-500/10" },
  { id: "question", label: "Question", icon: HelpCircle, color: "text-purple-500", bg: "bg-purple-500/10" },
  { id: "risk", label: "Risk", icon: AlertTriangle, color: "text-destructive", bg: "bg-destructive/10" },
  { id: "opportunity", label: "Opportunity", icon: TrendingUp, color: "text-emerald-500", bg: "bg-emerald-500/10" },
] as const;

export function CenterPanel({ data }: CenterPanelProps) {
  const [notes, setNotes] = useState<WorkspaceNote[]>(data.notes);
  const [newNote, setNewNote] = useState("");
  const [selectedType, setSelectedType] = useState<WorkspaceNote["type"]>("note");

  const handleAddNote = () => {
    if (!newNote.trim()) return;
    const note: WorkspaceNote = {
      id: `n-${Date.now()}`,
      type: selectedType,
      content: newNote,
      createdAt: new Date().toISOString(),
    };
    setNotes([note, ...notes]);
    setNewNote("");
  };

  return (
    <div className="space-y-8">
      {/* Canvas Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight">Workspace Canvas</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Capture thoughts, list assumptions, and identify risks to build out your decision model.
        </p>
      </div>

      {/* Input Area */}
      <SurfaceCard title="" className="p-4 shadow-sm border-primary/20">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {NOTE_TYPES.map((type) => {
              const Icon = type.icon;
              const isSelected = selectedType === type.id;
              return (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id as WorkspaceNote["type"])}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors border",
                    isSelected 
                      ? `${type.bg} ${type.color} border-transparent` 
                      : "bg-background text-muted-foreground border-border hover:bg-muted"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {type.label}
                </button>
              );
            })}
          </div>
          
          <div className="relative">
            <Textarea 
              placeholder={`Add a new ${selectedType}...`}
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              className="min-h-[100px] resize-none pb-12"
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                  handleAddNote();
                }
              }}
            />
            <div className="absolute bottom-3 right-3 flex items-center gap-2">
              <span className="text-xs text-muted-foreground hidden sm:inline-block">Cmd + Enter to save</span>
              <Button size="sm" onClick={handleAddNote} disabled={!newNote.trim()}>
                <Plus className="mr-1 h-3.5 w-3.5" />
                Add {selectedType}
              </Button>
            </div>
          </div>
        </div>
      </SurfaceCard>

      {/* Canvas Items */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold mb-4">Canvas Items ({notes.length})</h3>
        
        {notes.length === 0 ? (
          <div className="text-center p-8 rounded-xl border border-dashed border-border bg-muted/20">
            <p className="text-sm text-muted-foreground">Your canvas is empty. Start adding items above.</p>
          </div>
        ) : (
          notes.map((note) => {
            const typeConfig = NOTE_TYPES.find(t => t.id === note.type)!;
            const Icon = typeConfig.icon;
            
            return (
              <SurfaceCard title="" key={note.id} className="group p-0 overflow-hidden transition-all hover:shadow-sm">
                <div className="flex items-stretch">
                  <div className="flex w-10 flex-none cursor-grab items-center justify-center bg-muted/30 text-muted-foreground/30 hover:text-muted-foreground active:cursor-grabbing">
                    <GripVertical className="h-4 w-4" />
                  </div>
                  <div className="flex-1 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className={cn("flex h-6 w-6 items-center justify-center rounded-md", typeConfig.bg, typeConfig.color)}>
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {typeConfig.label}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed">{note.content}</p>
                  </div>
                </div>
              </SurfaceCard>
            );
          })
        )}
      </div>
    </div>
  );
}
