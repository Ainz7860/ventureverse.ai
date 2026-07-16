"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";

import { Button } from "@/components/design-system/ui/button";
import { decisionWizardSchema, type DecisionWizardFormValues } from "./schema";
import { WizardProgress } from "./wizard-progress";
import { Step1Type } from "./step-1-type";
import { Step2Area } from "./step-2-area";
import { Step3Situation } from "./step-3-situation";
import { Step4Goals } from "./step-4-goals";
import { Step5Constraints } from "./step-5-constraints";
import { Step6Review } from "./step-6-review";

import { useDecisionStore } from "@/stores/decision-store";
import { useProjectStore } from "@/stores/project-store";
import { useCollaborationStore } from "@/stores/collaboration-store";
import type { WorkspaceData } from "@/lib/mock-data/workspace";
import type { HubDecision } from "@/lib/mock-data/decisions";

const TOTAL_STEPS = 6;

const STEP_CONTENT: Record<number, { title: string; description: string; fields: (keyof DecisionWizardFormValues)[] }> = {
  1: { title: "Decision Type", description: "What kind of decision are you making?", fields: ["type"] },
  2: { title: "Business Area", description: "Which area of the business does this affect most?", fields: ["area"] },
  3: { title: "The Situation", description: "Describe the current state of affairs.", fields: ["situation"] },
  4: { title: "Goals", description: "What does success look like?", fields: ["goals"] },
  5: { title: "Constraints", description: "What limits do you have?", fields: ["constraints"] },
  6: { title: "Review", description: "Ready to launch your decision workspace?", fields: [] },
};

export function DecisionWizard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialType = searchParams.get("type");
  const initialTitle = searchParams.get("title");
  const addDecision = useDecisionStore((state) => state.addDecision);
  const { activeProjectId } = useProjectStore();
  const addActivity = useCollaborationStore((state) => state.addActivity);

  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const methods = useForm<DecisionWizardFormValues>({
    resolver: zodResolver(decisionWizardSchema),
    mode: "onChange",
    defaultValues: {
      type: initialType || "",
      area: "",
      situation: initialTitle || "",
      goals: [],
      constraints: {
        budget: "",
        time: "",
        resources: "",
        riskTolerance: "medium",
      },
    },
  });

  const { trigger, handleSubmit, formState: { isValid } } = methods;

  const nextStep = async () => {
    const fieldsToValidate = STEP_CONTENT[step].fields;
    const isStepValid = await trigger(fieldsToValidate as any);
    
    if (isStepValid && step < TOTAL_STEPS) {
      setStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const onSubmit = async (data: DecisionWizardFormValues) => {
    setIsSubmitting(true);
    
    // Simulate network request
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const newId = `d-${Date.now()}`;
    const now = new Date().toISOString();

    const newWorkspaceData: WorkspaceData = {
      id: newId,
      projectId: activeProjectId || "proj-default",
      title: initialTitle || data.situation.split(".")[0].trim() || data.type, // Prefer the modal title, then situation first sentence, then type
      type: data.type,
      area: data.area,
      status: "in_progress",
      situation: data.situation,
      goals: data.goals.map((g: any) => g.value),
      constraints: {
        time: data.constraints.time,
        budget: data.constraints.budget,
        riskTolerance: data.constraints.riskTolerance,
      },
      notes: [],
      confidence: 50,
      timeline: [
        {
          id: `t-${Date.now()}`,
          timestamp: now,
          title: "Decision Framed",
          description: "Initial context and goals established.",
          icon: "CheckCircle",
        }
      ],
      aiSuggestions: [],
      glossary: [],
    };

    const newHubDecision: HubDecision = {
      id: newId,
      projectId: activeProjectId || "proj-default",
      title: newWorkspaceData.title,
      category: data.type,
      area: data.area,
      status: "in_progress",
      confidence: 50,
      updatedAt: now,
      createdAt: now,
      estimatedImpact: "medium",
      href: `/decisions/${newId}/frame`,
    };

    addDecision(newWorkspaceData, newHubDecision);
    
    addActivity({
      projectId: activeProjectId || "proj-default",
      type: "decision_created",
      title: "Decision Created",
      description: `Started framing: ${newWorkspaceData.title}`,
      link: `/decisions/${newId}/frame`
    });

    router.push(`/decisions/${newId}/frame`);
  };

  return (
    <div className="mx-auto max-w-3xl pt-8 pb-24">
      <WizardProgress 
        currentStep={step} 
        totalSteps={TOTAL_STEPS} 
        title={STEP_CONTENT[step].title} 
        description={STEP_CONTENT[step].description} 
      />

      <div className="mt-12 min-h-[400px]">
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                {step === 1 && <Step1Type />}
                {step === 2 && <Step2Area />}
                {step === 3 && <Step3Situation />}
                {step === 4 && <Step4Goals />}
                {step === 5 && <Step5Constraints />}
                {step === 6 && <Step6Review setStep={setStep} />}
              </motion.div>
            </AnimatePresence>

            {/* Sticky Footer for Mobile & Desktop Navigation */}
            <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/80 p-4 backdrop-blur-md md:static md:mt-12 md:border-t-0 md:bg-transparent md:p-0 md:backdrop-blur-none">
              <div className="mx-auto flex max-w-3xl items-center justify-between">
                <Button 
                  type="button" 
                  variant="ghost" 
                  onClick={prevStep}
                  disabled={step === 1 || isSubmitting}
                >
                  <ChevronLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                
                {step < TOTAL_STEPS ? (
                  <Button type="button" onClick={nextStep} className="min-w-[120px]">
                    Next
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                ) : (
                  <Button type="submit" disabled={!isValid || isSubmitting} className="min-w-[160px]">
                    {isSubmitting ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : null}
                    {isSubmitting ? "Creating..." : "Create Decision"}
                  </Button>
                )}
              </div>
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
}
