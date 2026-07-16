import { z } from "zod";

export const decisionWizardSchema = z.object({
  type: z.string().min(1, "Please select a decision type"),
  area: z.string().min(1, "Please select a business area"),
  situation: z.string().min(20, "Please provide at least 20 characters to describe the situation"),
  goals: z.array(z.string()).min(1, "Please select at least one goal"),
  constraints: z.object({
    budget: z.string().optional(),
    time: z.string().min(1, "Please specify a time constraint"),
    resources: z.string().optional(),
    riskTolerance: z.enum(["low", "medium", "high"]),
  }),
});

export type DecisionWizardFormValues = z.infer<typeof decisionWizardSchema>;

export const DECISION_TYPES = [
  { id: "pricing", label: "Pricing Strategy", description: "Set or adjust product pricing", icon: "DollarSign" },
  { id: "hiring", label: "Hiring & Team", description: "Decide on roles, timing, and structure", icon: "Users" },
  { id: "marketing", label: "Marketing", description: "Campaigns, channels, and spend", icon: "Megaphone" },
  { id: "product", label: "Product & Features", description: "Roadmap, launches, and cuts", icon: "Package" },
  { id: "finance", label: "Finance & Capital", description: "Fundraising, budgets, and cash flow", icon: "LineChart" },
  { id: "operations", label: "Operations", description: "Vendors, software, and processes", icon: "Settings" },
  { id: "expansion", label: "Expansion", description: "New markets and acquisitions", icon: "Globe" },
  { id: "other", label: "Other", description: "Custom decision", icon: "MoreHorizontal" },
] as const;

export const BUSINESS_AREAS = [
  "Finance", "Operations", "Marketing", "Sales", "Product", "Engineering", "HR", "Customer Success"
] as const;

export const COMMON_GOALS = [
  "Increase revenue",
  "Reduce costs",
  "Improve growth rate",
  "Reduce risk",
  "Increase customer satisfaction",
  "Improve team morale",
  "Gain market share",
  "Speed up time-to-market"
] as const;
