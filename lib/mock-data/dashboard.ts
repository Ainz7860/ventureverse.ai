import type { LifecycleState } from "@/lib/design-system/types";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type HealthMetric = {
  id: string;
  label: string;
  score: number;
  trend: "up" | "down" | "stable";
  description: string;
};

export type BusinessHealth = {
  overall: number;
  confidence: number;
  metrics: HealthMetric[];
};

export type MockDecision = {
  id: string;
  title: string;
  type: string;
  state: LifecycleState;
  updatedAt: string;
  href: string;
};

export type ActivityItem = {
  id: string;
  type: "decision_created" | "decision_completed" | "insight_unlocked" | "achievement_earned" | "simulation_run";
  title: string;
  description: string;
  timestamp: string;
  icon: "ListChecks" | "CheckCircle2" | "Lightbulb" | "Trophy" | "FlaskConical";
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  earned: boolean;
  earnedAt?: string;
  icon: "Trophy" | "Star" | "Zap" | "Target" | "Flame" | "Medal";
};

export type ProgressDataPoint = {
  week: string;
  decisions: number;
  insights: number;
};

export type QuickAction = {
  id: string;
  label: string;
  description: string;
  href: string;
  icon: "PlusCircle" | "FlaskConical" | "Layers" | "BookOpen" | "TrendingUp";
  variant: "primary" | "secondary";
};

export type Notification = {
  id: string;
  type: "info" | "warning" | "success";
  title: string;
  body: string;
  timestamp: string;
  read: boolean;
};

export type DailyInsight = {
  title: string;
  body: string;
  source: string;
};

export type BusinessTip = {
  title: string;
  body: string;
  category: string;
};

// ---------------------------------------------------------------------------
// Mock Data
// ---------------------------------------------------------------------------

export const MOCK_BUSINESS_HEALTH: BusinessHealth = {
  overall: 72,
  confidence: 68,
  metrics: [
    {
      id: "financial",
      label: "Financial Health",
      score: 65,
      trend: "up",
      description: "Cash flow is improving. Consider reviewing your pricing strategy.",
    },
    {
      id: "growth",
      label: "Growth",
      score: 78,
      trend: "up",
      description: "Strong customer acquisition momentum over the last 30 days.",
    },
    {
      id: "risk",
      label: "Risk",
      score: 58,
      trend: "stable",
      description: "Market competition is moderate. Two key risks identified.",
    },
    {
      id: "innovation",
      label: "Innovation",
      score: 82,
      trend: "up",
      description: "Product differentiation score is above industry average.",
    },
    {
      id: "confidence",
      label: "Decision Confidence",
      score: 68,
      trend: "up",
      description: "Your last 3 decisions had well-documented reasoning.",
    },
  ],
};

export const MOCK_ACTIVE_DECISIONS: MockDecision[] = [
  {
    id: "d-001",
    title: "Should we raise our service pricing by 20%?",
    type: "Pricing Decision",
    state: "in_progress",
    updatedAt: "2 hours ago",
    href: "/decisions/d-001/frame",
  },
  {
    id: "d-002",
    title: "Hire a part-time marketing assistant or run ads?",
    type: "Resource Allocation",
    state: "simulated",
    updatedAt: "Yesterday",
    href: "/decisions/d-002/frame",
  },
  {
    id: "d-003",
    title: "Launch on Instagram before refining the product?",
    type: "Go/No-Go",
    state: "suggested",
    updatedAt: "3 days ago",
    href: "/decisions/d-003/frame",
  },
];

export const MOCK_RECENT_DECISIONS: MockDecision[] = [
  {
    id: "d-004",
    title: "Pivot from B2C to B2B model",
    type: "Strategic Pivot",
    state: "decided",
    updatedAt: "1 week ago",
    href: "/decisions/d-004/frame",
  },
  {
    id: "d-005",
    title: "Use Shopify vs. build a custom store",
    type: "Build vs. Buy",
    state: "outcome_logged",
    updatedAt: "2 weeks ago",
    href: "/decisions/d-005/frame",
  },
];

export const MOCK_ACTIVITY: ActivityItem[] = [
  {
    id: "a-001",
    type: "decision_created",
    title: "New decision started",
    description: "Pricing Decision: Service pricing increase analysis",
    timestamp: "2 hours ago",
    icon: "ListChecks",
  },
  {
    id: "a-002",
    type: "simulation_run",
    title: "Simulation completed",
    description: "Marketing spend vs. revenue scenario modeled",
    timestamp: "Yesterday at 3:42 PM",
    icon: "FlaskConical",
  },
  {
    id: "a-003",
    type: "achievement_earned",
    title: "Achievement unlocked",
    description: "First Simulation — ran your first scenario model",
    timestamp: "Yesterday at 3:40 PM",
    icon: "Trophy",
  },
  {
    id: "a-004",
    type: "insight_unlocked",
    title: "New insight added",
    description: "Pricing psychology: The anchoring effect explained",
    timestamp: "2 days ago",
    icon: "Lightbulb",
  },
  {
    id: "a-005",
    type: "decision_completed",
    title: "Decision resolved",
    description: "B2C to B2B pivot — outcome logged as positive",
    timestamp: "1 week ago",
    icon: "CheckCircle2",
  },
];

export const MOCK_ACHIEVEMENTS: Achievement[] = [
  {
    id: "ach-001",
    title: "First Steps",
    description: "Completed onboarding",
    earned: true,
    earnedAt: "Today",
    icon: "Star",
  },
  {
    id: "ach-002",
    title: "Decision Maker",
    description: "Created your first decision",
    earned: true,
    earnedAt: "Yesterday",
    icon: "Target",
  },
  {
    id: "ach-003",
    title: "Simulator",
    description: "Ran your first simulation",
    earned: true,
    earnedAt: "Yesterday",
    icon: "Zap",
  },
  {
    id: "ach-004",
    title: "On a Roll",
    description: "3 decisions in one week",
    earned: false,
    icon: "Flame",
  },
  {
    id: "ach-005",
    title: "Strategic Thinker",
    description: "Completed 5 full decision flows",
    earned: false,
    icon: "Trophy",
  },
  {
    id: "ach-006",
    title: "Confident Leader",
    description: "Achieve 80%+ confidence score",
    earned: false,
    icon: "Medal",
  },
];

export const MOCK_PROGRESS_DATA: ProgressDataPoint[] = [
  { week: "Week 1", decisions: 1, insights: 2 },
  { week: "Week 2", decisions: 2, insights: 4 },
  { week: "Week 3", decisions: 1, insights: 3 },
  { week: "Week 4", decisions: 3, insights: 6 },
];

export const MOCK_QUICK_ACTIONS: QuickAction[] = [
  {
    id: "qa-new",
    label: "New Decision",
    description: "Start a structured decision flow",
    href: "/decisions/new",
    icon: "PlusCircle",
    variant: "primary",
  },
  {
    id: "qa-simulate",
    label: "Simulate",
    description: "Run a what-if scenario safely",
    href: "/decisions",
    icon: "FlaskConical",
    variant: "secondary",
  },
  {
    id: "qa-sandbox",
    label: "Business Sandbox",
    description: "Explore ideas without consequence",
    href: "/decisions",
    icon: "Layers",
    variant: "secondary",
  },
  {
    id: "qa-learn",
    label: "Learn",
    description: "Business concepts, explained simply",
    href: "/progress",
    icon: "BookOpen",
    variant: "secondary",
  },
  {
    id: "qa-progress",
    label: "My Progress",
    description: "Track your growth over time",
    href: "/progress",
    icon: "TrendingUp",
    variant: "secondary",
  },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: "n-001",
    type: "info",
    title: "Decision needs attention",
    body: "Your pricing decision has been in progress for 2 days. Ready to continue?",
    timestamp: "2 hours ago",
    read: false,
  },
  {
    id: "n-002",
    type: "success",
    title: "Simulation complete",
    body: "Your marketing spend simulation is ready to review.",
    timestamp: "Yesterday",
    read: false,
  },
  {
    id: "n-003",
    type: "warning",
    title: "Confidence score dipped",
    body: "Your Risk metric dropped 8 points. Consider reviewing your risk log.",
    timestamp: "2 days ago",
    read: true,
  },
];

export const MOCK_DAILY_INSIGHT: DailyInsight = {
  title: "The Power of Constraint in Decision Making",
  body: "When you limit your options to three or fewer choices, you reduce decision fatigue and increase commitment to the outcome. Your current pricing decision has 4 options — consider narrowing it.",
  source: "Behavioral economics research",
};

export const MOCK_BUSINESS_TIP: BusinessTip = {
  title: "Price on value, not cost",
  body: "Cost-plus pricing is the most common mistake early founders make. Your customers pay for what they gain, not what it costs you to deliver it. Calculate your customer's expected ROI first, then price accordingly.",
  category: "Pricing Strategy",
};

export const MOCK_MENTOR_RECOMMENDATION = {
  title: "Continue your Pricing Decision",
  subtitle:
    "You're 60% through framing your pricing increase. Completing the simulation step will unlock your confidence score and a personalized recommendation.",
  ctaLabel: "Continue Decision",
  ctaHref: "/decisions/d-001/frame",
};
