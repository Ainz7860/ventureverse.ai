import { aiService } from "@/lib/ai/service";
import { ReportType, ReportFormat, ReportStyle, ReportGenerationOptions, PresentationSlide } from "./types";
import { z } from "zod";

const presentationSchema = z.object({
  slides: z.array(z.object({
    id: z.string(),
    title: z.string(),
    bullets: z.array(z.string()),
    speakerNotes: z.string(),
    recommendedVisuals: z.string(),
    keyTakeaways: z.array(z.string())
  }))
});

export async function generateReport(
  options: ReportGenerationOptions,
  contextData: {
    decision?: any;
    documents?: string;
    research?: string;
  }
): Promise<{ markdown?: string; slides?: PresentationSlide[] }> {
  
  const isPresentation = options.type.includes("Deck") || options.type.includes("Pitch") || options.type.includes("Presentation");
  
  const contextBlock = `
    --- DECISION CONTEXT ---
    ${options.includeDecision && contextData.decision ? JSON.stringify(contextData.decision, null, 2) : "None provided"}
    
    --- DOCUMENT KNOWLEDGE ---
    ${options.includeDocuments && contextData.documents ? contextData.documents : "None provided"}
    
    --- INTERNET RESEARCH ---
    ${options.includeResearch && contextData.research ? contextData.research : "None provided"}
  `;

  if (isPresentation) {
    const prompt = `Generate a highly professional presentation outline for a ${options.type}.
    Style: ${options.style}
    Target Audience: ${options.audience || "General Business Audience"}
    Custom Instructions: ${options.customInstructions || "None"}
    
    Use the following business context to inform the presentation:
    ${contextBlock}
    `;

    const systemMessage = `You are an elite business consultant creating a presentation deck. 
    You must output a highly structured JSON array of slides. 
    Do not fabricate information; use the provided context. 
    Include detailed speaker notes and recommendations for visuals on each slide.`;
    
    // Use the raw text and then we parse it? No, we should use processRequest if we had an AIAction for it.
    // However, processRequest requires an AIAction defined in SYSTEM_PROMPTS. 
    // Since we don't want to mess with existing SYSTEM_PROMPTS if we can avoid it, we can just use generateRawText and tell it to output JSON.
    const result = await aiService.generateRawText(
      prompt + "\n\nOUTPUT ONLY VALID JSON matching the schema.", 
      systemMessage
    );
    
    try {
      // Find JSON block in the markdown
      const jsonMatch = result.match(/```(?:json)?\s*(\{[\s\S]*?\})\s*```/) || result.match(/(\{[\s\S]*?\})/);
      const jsonStr = jsonMatch ? jsonMatch[1] : result;
      const parsed = JSON.parse(jsonStr);
      const validated = presentationSchema.parse(parsed);
      
      // Ensure IDs
      validated.slides.forEach(s => {
        if (!s.id) s.id = (typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).substring(2));
      });
      
      return { slides: validated.slides };
    } catch (e) {
      console.error("Failed to parse presentation JSON", e);
      throw new Error("AI generated invalid presentation format.");
    }
  } else {
    // Standard Markdown Document
    const prompt = `Generate a comprehensive and professional ${options.type}.
    Style: ${options.style}
    Target Audience: ${options.audience || "General Business Audience"}
    Custom Instructions: ${options.customInstructions || "None"}
    
    Use the following business context to inform the report. You must synthesize this information into a cohesive, well-structured document.
    Include standard sections like Executive Summary, Analysis, Findings, Recommendations, etc. as appropriate for a ${options.type}.
    Use professional markdown formatting (headers, bold, lists, tables).
    
    ${contextBlock}
    `;

    const systemMessage = `You are an elite business consultant. Generate a top-tier business report. 
    Format using Markdown. 
    Do not fabricate information that contradicts the context. 
    If referencing specific documents or research from the context, mention them clearly.
    Maintain a highly professional, ${options.style.toLowerCase()} tone.`;

    const result = await aiService.generateRawText(prompt, systemMessage);
    
    return { markdown: result };
  }
}
