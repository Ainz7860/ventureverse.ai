"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import * as Icons from "lucide-react";
import { Button } from "@/components/design-system/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from "@/components/design-system/ui/dialog";
import { Input } from "@/components/design-system/ui/input";
import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import { MOCK_DECISION_TEMPLATES } from "@/lib/mock-data/decisions";
import { cn } from "@/lib/utils";

type CreateDecisionModalProps = {
  children?: React.ReactNode;
};

export function CreateDecisionModal({ children }: CreateDecisionModalProps) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"choose_template" | "custom_details">("choose_template");
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [decisionTitle, setDecisionTitle] = useState("");
  const router = useRouter();

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
    if (!newOpen) {
      setTimeout(() => {
        setStep("choose_template");
        setSelectedTemplate(null);
        setDecisionTitle("");
      }, 300);
    }
  };

  const handleCreate = () => {
    handleOpenChange(false);
    const params = new URLSearchParams();
    if (selectedTemplate && selectedTemplate !== "custom") {
      params.set("type", selectedTemplate);
    }
    if (decisionTitle) {
      params.set("title", decisionTitle);
    }
    router.push(`/decisions/new?${params.toString()}`);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {children || <Button>Start New Decision</Button>}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] overflow-hidden">
        {step === "choose_template" ? (
          <>
            <DialogHeader>
              <DialogTitle>Create New Decision</DialogTitle>
              <DialogDescription>
                Choose a template to start with, or create a custom decision from scratch.
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4 sm:grid-cols-2">
              <SurfaceCard
                title="Custom Decision"
                onClick={() => {
                  setSelectedTemplate("custom");
                  setStep("custom_details");
                }}
                className={cn(
                  "cursor-pointer border-dashed border-2 hover:border-primary/50 hover:bg-primary/5 transition-colors p-4",
                  selectedTemplate === "custom" && "border-primary bg-primary/5"
                )}
              >
                <div className="flex h-10 w-10 mb-3 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icons.Plus className="h-5 w-5" />
                </div>
                <p className="text-sm text-muted-foreground mt-2">Start completely from scratch</p>
              </SurfaceCard>
              
              {MOCK_DECISION_TEMPLATES.map((template) => {
                const Icon = Icons[template.icon as keyof typeof Icons] as React.ElementType;
                return (
                  <SurfaceCard
                    key={template.id}
                    title={template.label}
                    onClick={() => {
                      setSelectedTemplate(template.id);
                      setStep("custom_details");
                    }}
                    className="cursor-pointer hover:border-primary/30 transition-colors p-4"
                  >
                    <div className="flex h-10 w-10 mb-3 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                      {Icon ? <Icon className="h-5 w-5" /> : null}
                    </div>
                    <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{template.description}</p>
                  </SurfaceCard>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Decision Details</DialogTitle>
              <DialogDescription>
                Give your decision a clear, actionable title.
              </DialogDescription>
            </DialogHeader>
            <div className="py-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="title" className="text-sm font-medium">Decision Title</label>
                  <Input 
                    id="title" 
                    placeholder="e.g. Should we raise pricing by 20%?" 
                    value={decisionTitle}
                    onChange={(e) => setDecisionTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && decisionTitle.trim()) {
                        handleCreate();
                      }
                    }}
                    autoFocus 
                  />
                </div>
              </div>
            </div>
            <DialogFooter className="gap-2 sm:gap-0">
              <Button variant="ghost" onClick={() => setStep("choose_template")}>
                Back
              </Button>
              <Button 
                onClick={handleCreate}
                disabled={!decisionTitle.trim()}
              >
                Create Decision
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
