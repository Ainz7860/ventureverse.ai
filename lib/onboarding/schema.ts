import { z } from "zod";

export const personaSchema = z.object({
  persona: z.enum(["student", "aspiring", "founder", "smb"], {
    required_error: "Please select the option that fits you best.",
  }),
});

export const stageSchema = z.object({
  stage: z.string().min(1, "Please select your current stage."),
});

export const profileSchema = z.object({
  businessName: z.string().optional(),
  businessType: z.string().min(1, "Please select a business type."),
  topConcern: z.string().min(1, "Please select your top concern."),
  timeBudget: z.string().min(1, "Please select your time availability."),
  budgetLevel: z.string().min(1, "Please select your budget level."),
});

export const goalsSchema = z.object({
  goals: z.array(z.string()).min(1, "Select at least one goal."),
});

export const experienceSchema = z.object({
  experienceLevel: z.enum(["beginner", "some", "experienced"], {
    required_error: "Please select your experience level.",
  }),
});

export type PersonaForm = z.infer<typeof personaSchema>;
export type StageForm = z.infer<typeof stageSchema>;
export type ProfileForm = z.infer<typeof profileSchema>;
export type GoalsForm = z.infer<typeof goalsSchema>;
export type ExperienceForm = z.infer<typeof experienceSchema>;

export type OnboardingData = {
  persona?: string;
  stage?: string;
  businessName?: string;
  businessType?: string;
  topConcern?: string;
  timeBudget?: string;
  budgetLevel?: string;
  goals?: string[];
  experienceLevel?: string;
  tourCompleted?: boolean;
  completedAt?: string;
};

export const onboardingDataSchema = z.object({
  persona: z.string().optional(),
  stage: z.string().optional(),
  businessName: z.string().optional(),
  businessType: z.string().optional(),
  topConcern: z.string().optional(),
  timeBudget: z.string().optional(),
  budgetLevel: z.string().optional(),
  goals: z.array(z.string()).optional(),
  experienceLevel: z.string().optional(),
  tourCompleted: z.boolean().optional(),
  completedAt: z.string().optional(),
});
