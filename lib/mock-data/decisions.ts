export type DecisionStatus = "draft" | "in_progress" | "review" | "completed" | "archived";
export type DecisionImpact = "low" | "medium" | "high" | "critical";

export type HubDecision = {
  id: string;
  projectId?: string;
  title: string;
  category: string; // e.g. "Pricing", "Hiring", "Product"
  area: string; // e.g. "Finance", "Operations", "Marketing"
  status: DecisionStatus;
  confidence: number;
  updatedAt: string; // ISO format for sorting
  createdAt: string; // ISO format for sorting
  estimatedImpact: DecisionImpact;
  timeRemaining?: string; // e.g. "2 days", "Overdue"
  href: string;
};

export type DecisionHubStats = {
  totalActive: number;
  totalCompleted: number;
  totalArchived: number;
  averageConfidence: number;
  aiRecommendation: string;
};

// ---------------------------------------------------------------------------
// Mock Data
// ---------------------------------------------------------------------------

export const MOCK_HUB_STATS: DecisionHubStats = {
  totalActive: 4,
  totalCompleted: 12,
  totalArchived: 2,
  averageConfidence: 78,
  aiRecommendation: "Your decision velocity is good, but confidence in financial decisions is trending lower. Consider using the AI Mentor to review your pricing strategy.",
};

const dateDaysAgo = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString();
};

export const MOCK_DECISIONS: HubDecision[] = [
  {
    id: "d-001",
    projectId: "proj-default",
    title: "Should we raise our service pricing by 20%?",
    category: "Pricing Strategy",
    area: "Finance",
    status: "in_progress",
    confidence: 65,
    updatedAt: dateDaysAgo(0),
    createdAt: dateDaysAgo(3),
    estimatedImpact: "high",
    timeRemaining: "2 days",
    href: "/decisions/d-001/frame",
  },
  {
    id: "d-002",
    projectId: "proj-default",
    title: "Hire a part-time marketing assistant or run ads?",
    category: "Resource Allocation",
    area: "Marketing",
    status: "review",
    confidence: 82,
    updatedAt: dateDaysAgo(1),
    createdAt: dateDaysAgo(5),
    estimatedImpact: "medium",
    timeRemaining: "12 hours",
    href: "/decisions/d-002/review",
  },
  {
    id: "d-003",
    projectId: "proj-default",
    title: "Launch on Instagram before refining the product?",
    category: "Go-to-Market",
    area: "Product",
    status: "draft",
    confidence: 45,
    updatedAt: dateDaysAgo(2),
    createdAt: dateDaysAgo(2),
    estimatedImpact: "critical",
    timeRemaining: "5 days",
    href: "/decisions/d-003/frame",
  },
  {
    id: "d-004",
    projectId: "proj-default",
    title: "Switch cloud hosting providers to save costs?",
    category: "Vendor Selection",
    area: "Operations",
    status: "completed",
    confidence: 92,
    updatedAt: dateDaysAgo(14),
    createdAt: dateDaysAgo(20),
    estimatedImpact: "high",
    href: "/decisions/d-004/outcome",
  },
  {
    id: "d-005",
    projectId: "proj-default",
    title: "Expand delivery radius to neighboring city?",
    category: "Expansion",
    area: "Operations",
    status: "archived",
    confidence: 60,
    updatedAt: dateDaysAgo(30),
    createdAt: dateDaysAgo(45),
    estimatedImpact: "medium",
    href: "/decisions/d-005/frame",
  },
  {
    id: "d-006",
    projectId: "proj-default",
    title: "Invest in new inventory management software?",
    category: "Software Tooling",
    area: "Operations",
    status: "completed",
    confidence: 88,
    updatedAt: dateDaysAgo(25),
    createdAt: dateDaysAgo(32),
    estimatedImpact: "medium",
    href: "/decisions/d-006/outcome",
  },
  {
    id: "d-007",
    projectId: "proj-default",
    title: "Offer a freemium tier to drive acquisition?",
    category: "Pricing Strategy",
    area: "Product",
    status: "in_progress",
    confidence: 70,
    updatedAt: dateDaysAgo(0),
    createdAt: dateDaysAgo(1),
    estimatedImpact: "critical",
    timeRemaining: "Overdue",
    href: "/decisions/d-007/frame",
  }
];

export const MOCK_DECISION_TEMPLATES = [
  { id: "t1", label: "Pricing Strategy", icon: "DollarSign", description: "Determine how to price your product or service." },
  { id: "t2", label: "Hiring & Team", icon: "Users", description: "Decide when and who to hire next." },
  { id: "t3", label: "Go-to-Market", icon: "Rocket", description: "Plan your product launch strategy." },
  { id: "t4", label: "Vendor Selection", icon: "Building2", description: "Choose between different software or service providers." },
];
