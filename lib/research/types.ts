export type ResearchCategory = 
  | "web"
  | "company"
  | "industry"
  | "technology"
  | "competitor"
  | "finance"
  | "market";

export interface ResearchQuery {
  id: string;
  projectId?: string;
  query: string;
  category: ResearchCategory;
  timestamp: number;
}

export interface ResearchSource {
  title: string;
  url: string;
  snippet: string;
  date?: string;
}

export interface ResearchResult {
  id: string;
  query: string;
  category: ResearchCategory;
  summary: string;
  keyInsights: string[];
  metrics?: Record<string, string>;
  risks?: string[];
  sources: ResearchSource[];
  timestamp: number;
  confidence: number;
}

export interface ResearchProvider {
  name: string;
  search(query: string, category: ResearchCategory): Promise<ResearchResult>;
}
