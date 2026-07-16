export type ReportType =
  | "Executive Summary"
  | "SWOT Analysis"
  | "Business Plan"
  | "Market Analysis"
  | "Competitor Analysis"
  | "Risk Assessment"
  | "Financial Summary"
  | "Product Launch Plan"
  | "Go-To-Market Strategy"
  | "Marketing Strategy"
  | "Pricing Strategy"
  | "Operations Report"
  | "Investment Brief"
  | "Investor Pitch"
  | "Board Meeting Report"
  | "Quarterly Business Review"
  | "AI Decision Summary"
  | "Custom Report"
  | "Executive Deck"
  | "Investor Deck"
  | "Board Meeting Deck"
  | "Startup Pitch"
  | "Business Review"
  | "Strategy Presentation";

export type ReportFormat = "document" | "presentation";

export type ReportStyle =
  | "Executive Style"
  | "Consulting Style"
  | "Investor Style"
  | "Board Presentation Style"
  | "Startup Style"
  | "Technical Style"
  | "Academic Style"
  | "Minimal Style";

export interface PresentationSlide {
  id: string;
  title: string;
  bullets: string[];
  speakerNotes: string;
  recommendedVisuals: string;
  keyTakeaways: string[];
}

export interface ReportContent {
  markdown?: string;
  slides?: PresentationSlide[];
}

export interface Report {
  id: string;
  projectId?: string;
  title: string;
  subtitle?: string;
  type: ReportType;
  format: ReportFormat;
  content: ReportContent;
  style: ReportStyle;
  audience?: string;
  createdAt: number;
  updatedAt: number;
  generatedBy: string; // "AI Mentor" or "User"
  isFavorite: boolean;
  isArchived: boolean;
}

export interface ReportGenerationOptions {
  type: ReportType;
  style: ReportStyle;
  audience?: string;
  customInstructions?: string;
  includeDecision?: boolean;
  includeDocuments?: boolean;
  includeResearch?: boolean;
}
