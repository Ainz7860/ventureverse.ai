import { ResearchCategory, ResearchProvider, ResearchResult, ResearchSource } from "./types";
import { v4 as uuidv4 } from "uuid";

export class MockResearchProvider implements ResearchProvider {
  name = "MockResearchProvider";

  async search(query: string, category: ResearchCategory): Promise<ResearchResult> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const q = query.toLowerCase();

    // Generate mock sources based on query
    const sources: ResearchSource[] = [
      {
        title: `Comprehensive Analysis: ${query}`,
        url: `https://business-insights.example.com/reports/${query.replace(/\s+/g, '-')}`,
        snippet: `Recent data suggests that ${query} is experiencing significant market shifts. Experts recommend careful observation of the emerging trends in this sector.`,
        date: new Date(Date.now() - 86400000 * 2).toISOString(), // 2 days ago
      },
      {
        title: `${query} vs Top Competitors (2026)`,
        url: `https://tech-radar.example.com/comparisons`,
        snippet: `When evaluating ${query}, the main differentiators are pricing and integration capabilities. The market is increasingly crowded but there is a clear leader.`,
        date: new Date(Date.now() - 86400000 * 5).toISOString(),
      },
      {
        title: `The Future of ${category} and ${query}`,
        url: `https://industry-trends.example.com/articles/future-of-${category}`,
        snippet: `As we look ahead, the intersection of AI and ${query} within the ${category} space will drive the next wave of innovation.`,
      }
    ];

    let summary = `This is a mocked research summary for "${query}". According to recent market analysis, this topic is currently trending.`;
    let keyInsights = [
      "Market adoption is growing steadily at 15% YoY.",
      "Primary users value reliability and integration capabilities above all.",
      "The barrier to entry is decreasing due to new AI tools."
    ];
    let metrics: Record<string, string> = {
      "Market Size": "$4.2B",
      "Growth Rate": "15% YoY",
      "Sentiment": "Positive"
    };
    let risks = [
      "Regulatory scrutiny in major markets.",
      "High competition from established players."
    ];

    // Some specific mock data for likely queries
    if (q.includes("openai") && q.includes("anthropic")) {
      summary = "OpenAI and Anthropic are the two leading AI research labs. OpenAI's GPT models are widely used for general-purpose tasks and reasoning, while Anthropic's Claude models are heavily favored for coding, large context windows, and safety-focused alignment.";
      keyInsights = [
        "OpenAI leads in consumer brand recognition and multimodal capabilities (Sora, Voice).",
        "Anthropic's Claude 3.5 Sonnet is widely considered the best model for software engineering.",
        "Both companies are pushing towards AGI but with different philosophical approaches to safety."
      ];
      metrics = {
        "OpenAI Valuation": "~$86B+",
        "Anthropic Valuation": "~$18B+",
        "Key Differentiator": "Enterprise vs Safety"
      };
      risks = [
        "Massive compute costs.",
        "Copyright lawsuits and regulatory challenges."
      ];
    }

    if (q.includes("stripe") && q.includes("razorpay")) {
      summary = "Stripe and Razorpay are leading payment gateways, but they target different primary markets. Stripe is the global standard for developers and internet businesses, while Razorpay dominates the Indian market with deep integrations into local payment methods like UPI.";
      keyInsights = [
        "Stripe's developer experience and API are unmatched globally.",
        "Razorpay has a massive moat in India due to complex local compliance and UPI integration.",
        "Stripe is expanding rapidly in enterprise, while Razorpay is expanding into neo-banking."
      ];
      metrics = {
        "Stripe Focus": "Global / US / EU",
        "Razorpay Focus": "India / South Asia",
        "Ease of use": "High for both"
      };
    }

    return {
      id: uuidv4(),
      query,
      category,
      summary,
      keyInsights,
      metrics,
      risks,
      sources,
      timestamp: Date.now(),
      confidence: 85,
    };
  }
}
