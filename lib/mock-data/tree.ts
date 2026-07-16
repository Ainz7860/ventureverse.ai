export type TreeNodeData = {
  id: string;
  label: string;
  description?: string;
  type: "root" | "option" | "outcome";
  impact?: "low" | "medium" | "high" | "critical";
  confidence?: number;
  risks?: number;
  opportunities?: number;
  children?: TreeNodeData[];
};

export const MOCK_DECISION_TREE: TreeNodeData = {
  id: "root",
  label: "Raise Service Pricing",
  description: "Main decision: Should we raise our service pricing by 20%?",
  type: "root",
  children: [
    {
      id: "opt-1",
      label: "Raise by 20%",
      description: "Immediate 20% price hike for all customers.",
      type: "option",
      risks: 2,
      opportunities: 1,
      confidence: 65,
      children: [
        {
          id: "out-1-1",
          label: "High Churn (20%+)",
          description: "Price-sensitive customers leave, causing revenue dip.",
          type: "outcome",
          impact: "critical",
          confidence: 30,
        },
        {
          id: "out-1-2",
          label: "Stable Revenue",
          description: "Customers accept price hike; revenue increases by 15%.",
          type: "outcome",
          impact: "high",
          confidence: 70,
        }
      ]
    },
    {
      id: "opt-2",
      label: "Grandfather Existing",
      description: "Raise prices 20% for new customers only.",
      type: "option",
      risks: 1,
      opportunities: 2,
      confidence: 85,
      children: [
        {
          id: "out-2-1",
          label: "Slow Revenue Growth",
          description: "It takes 12 months to see meaningful revenue impact.",
          type: "outcome",
          impact: "medium",
          confidence: 80,
        },
        {
          id: "out-2-2",
          label: "Zero Churn",
          description: "Existing customers are retained at 99%.",
          type: "outcome",
          impact: "high",
          confidence: 90,
        }
      ]
    },
    {
      id: "opt-3",
      label: "Do Nothing",
      description: "Maintain current pricing structure.",
      type: "option",
      risks: 3,
      opportunities: 0,
      confidence: 50,
      children: [
        {
          id: "out-3-1",
          label: "Margin Compression",
          description: "Rising operational costs compress margins by 5%.",
          type: "outcome",
          impact: "critical",
          confidence: 95,
        }
      ]
    }
  ]
};
