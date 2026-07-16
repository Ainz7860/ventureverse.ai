export type StrategyType = "low_risk" | "balanced" | "high_growth";

export type Strategy = {
  id: string;
  type: StrategyType;
  title: string;
  description: string;
  estimatedImpact: string;
  confidenceScore: number;
  riskLevel: "Low" | "Medium" | "High";
  timeHorizon: string;
  resourceRequirements: string;
  pros: string[];
  cons: string[];
  aiReasoning: string;
  risksAndOpportunities: {
    risks: string[];
    opportunities: string[];
  };
};

export const MOCK_EXECUTIVE_SUMMARY = {
  objective: "Determine the optimal pricing strategy for Q3 to maximize revenue without causing a churn spike.",
  currentContext: "Current pricing has been stagnant for 2 years. Competitors have recently raised prices by 15-25%.",
  constraints: [
    "Marketing budget is locked at $10k/mo.",
    "Customer support team is currently at capacity.",
    "Must maintain at least 65% gross margin."
  ]
};

export const MOCK_STRATEGIES: Strategy[] = [
  {
    id: "strat-1",
    type: "low_risk",
    title: "Grandfather Existing Users",
    description: "Raise prices by 20% for new signups only, keeping existing customers on their current plans.",
    estimatedImpact: "+5% Revenue / -0% Churn",
    confidenceScore: 92,
    riskLevel: "Low",
    timeHorizon: "12-18 Months",
    resourceRequirements: "Low (Billing system update)",
    pros: [
      "Zero impact on existing customer churn",
      "Easiest to communicate and execute",
      "Immediate margin improvement on new sales"
    ],
    cons: [
      "Slowest path to revenue growth",
      "Creates two tiers of customers over time",
      "Leaves money on the table for highly engaged users"
    ],
    aiReasoning: "This strategy minimizes immediate disruption. Based on your low risk tolerance and current support capacity constraints, insulating your existing base guarantees stable recurring revenue while capturing higher margins on new growth.",
    risksAndOpportunities: {
      risks: ["Revenue growth may not meet Q4 targets.", "Complexity in billing systems long-term."],
      opportunities: ["Can use 'price lock' as a marketing tool to drive urgent signups before the change."]
    }
  },
  {
    id: "strat-2",
    type: "balanced",
    title: "Tiered 15% Increase with Added Value",
    description: "Raise prices by 15% across the board, but bundle in the new Analytics feature to soften the blow.",
    estimatedImpact: "+12% Revenue / +2% Churn",
    confidenceScore: 85,
    riskLevel: "Medium",
    timeHorizon: "3-6 Months",
    resourceRequirements: "Medium (Marketing & Support)",
    pros: [
      "Strong, immediate revenue bump",
      "Feature bundling increases perceived value",
      "Forces migration to newer, better-supported tiers"
    ],
    cons: [
      "Requires marketing coordination",
      "Will cause a slight, temporary churn spike",
      "Requires support team readiness for complaints"
    ],
    aiReasoning: "A 15% increase is perfectly aligned with recent competitor moves. By bundling Analytics, you change the narrative from a 'price hike' to a 'product upgrade', historically reducing churn by up to 40% in similar SaaS scenarios.",
    risksAndOpportunities: {
      risks: ["Support team may be temporarily overwhelmed.", "2% churn spike could impact short-term MRR metrics."],
      opportunities: ["Higher overall ARPU (Average Revenue Per User).", "Increased adoption of the Analytics feature."]
    }
  },
  {
    id: "strat-3",
    type: "high_growth",
    title: "Aggressive 25% Increase",
    description: "Implement a flat 25% price increase across all tiers and customers with 30 days notice.",
    estimatedImpact: "+18% Revenue / +6% Churn",
    confidenceScore: 68,
    riskLevel: "High",
    timeHorizon: "1-2 Months",
    resourceRequirements: "High (Sales & Support)",
    pros: [
      "Fastest path to maximum revenue",
      "Weeds out low-value, high-support customers",
      "Immediately resets market positioning"
    ],
    cons: [
      "High probability of noticeable churn",
      "Potential negative brand sentiment/PR",
      "High stress on support and retention teams"
    ],
    aiReasoning: "This is a high-risk, high-reward play. Your product is sticky enough that 94% of users will likely absorb the cost. The 6% that churn are likely your lowest-margin accounts, meaning your overall profitability will skyrocket despite the optics of lost logos.",
    risksAndOpportunities: {
      risks: ["Losing highly vocal legacy customers.", "Competitors using the price hike to poach accounts."],
      opportunities: ["Dramatically improved gross margins.", "Frees up support resources for premium customers."]
    }
  }
];

export const MOCK_RECOMMENDATION = MOCK_STRATEGIES[1]; // Balanced Strategy
