export type WorkspaceNote = {
  id: string;
  type: "note" | "assumption" | "question" | "risk" | "opportunity";
  content: string;
  createdAt: string;
};

export type TimelineEvent = {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  icon: "CheckCircle" | "MessageSquare" | "AlertTriangle" | "Zap";
};

export type WorkspaceData = {
  id: string;
  projectId: string;
  title: string;
  type: string;
  area: string;
  status: "in_progress" | "review" | "completed";
  situation: string;
  goals: string[];
  constraints: {
    time: string;
    budget?: string;
    riskTolerance: string;
  };
  notes: WorkspaceNote[];
  confidence: number;
  confidenceReason?: string;
  timeline: TimelineEvent[];
  aiSuggestions: string[];
  glossary: { term: string; definition: string }[];
  executiveSummary?: string;
  keyInsights?: string[];
  recommendedFocus?: string[];
};

export const MOCK_WORKSPACE_DATA: WorkspaceData = {
  id: "d-001",
  projectId: "proj-default",
  title: "Should we raise our service pricing by 20%?",
  type: "Pricing Strategy",
  area: "Finance",
  status: "in_progress",
  confidence: 65,
  situation: "Our main competitor just lowered their prices by 15%. We are losing some price-sensitive customers, but our premium customers are staying. Our operational costs have increased by 10% over the last year.",
  goals: ["Increase revenue", "Maintain premium positioning", "Cover rising operational costs"],
  constraints: {
    time: "Before Q3 starts (2 weeks)",
    budget: "No marketing budget for this",
    riskTolerance: "Medium",
  },
  notes: [
    {
      id: "n1",
      type: "assumption",
      content: "Premium customers are not price-sensitive and will accept a 20% increase.",
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: "n2",
      type: "risk",
      content: "We might lose up to 15% of our entry-level customer base.",
      createdAt: new Date(Date.now() - 43200000).toISOString(),
    },
    {
      id: "n3",
      type: "question",
      content: "How will we communicate this to existing customers?",
      createdAt: new Date(Date.now() - 3600000).toISOString(),
    }
  ],
  timeline: [
    {
      id: "t1",
      timestamp: new Date(Date.now() - 172800000).toISOString(),
      title: "Decision Framed",
      description: "Initial context and goals established.",
      icon: "CheckCircle",
    },
    {
      id: "t2",
      timestamp: new Date(Date.now() - 86400000).toISOString(),
      title: "AI Analysis",
      description: "AI identified price sensitivity as a core risk.",
      icon: "Zap",
    },
    {
      id: "t3",
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      title: "Risk Added",
      description: "Added risk about entry-level customers.",
      icon: "AlertTriangle",
    }
  ],
  aiSuggestions: [
    "Run a quick sensitivity analysis on the entry-level cohort.",
    "Draft a communication plan emphasizing value over price.",
    "Consider grandfathering existing customers for 6 months."
  ],
  glossary: [
    { term: "Price Elasticity", definition: "How demand changes in response to a change in price." },
    { term: "Churn Rate", definition: "The percentage of customers who stop using the service." },
    { term: "Grandfathering", definition: "Allowing existing customers to keep their old pricing." }
  ]
};
