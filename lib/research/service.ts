import { ResearchCategory, ResearchProvider, ResearchResult } from "./types";
import { MockResearchProvider } from "./providers";

class ResearchService {
  private provider: ResearchProvider;

  constructor() {
    // Currently defaulting to MockResearchProvider.
    // In the future, we can initialize Tavily/Serper based on env vars, similar to aiService.
    this.provider = new MockResearchProvider();
    console.log(`✓ ${this.provider.name} initialized for Research Engine`);
  }

  async search(query: string, category: ResearchCategory = "web"): Promise<ResearchResult> {
    try {
      console.log(`[Research Engine] Searching for "${query}" via ${this.provider.name}`);
      const result = await this.provider.search(query, category);
      return result;
    } catch (error) {
      console.error("[Research Engine] Search failed:", error);
      throw new Error("Research Engine failed to retrieve data.");
    }
  }
}

export const researchService = new ResearchService();
