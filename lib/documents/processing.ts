export type DocumentStatus = "processing" | "ready" | "error";

export interface DocumentChunk {
  id: string;
  documentId: string;
  text: string;
  index: number;
}

export interface AISummary {
  shortSummary: string;
  detailedSummary: string;
  keyInsights: string[];
  keyRisks: string[];
  keyOpportunities: string[];
  importantNumbers: Record<string, string>;
  actionItems: string[];
}

export interface DocumentMetadata {
  id: string;
  projectId?: string;
  fileName: string;
  fileType: string;
  uploadTime: string;
  fileSize: number;
  extractedText: string;
  chunks: DocumentChunk[];
  status: DocumentStatus;
  
  // Organization & Knowledge Base
  tags: string[];
  category?: string;
  collectionId?: string;
  folderId?: string;
  isFavorite?: boolean;
  isArchived?: boolean;
  
  // AI Analysis
  aiSummary?: AISummary;
  relatedDocumentIds?: string[];
  
  // Stats
  wordCount?: number;
  lastIndexed?: string;

  notes?: string;
  error?: string;
}

/**
 * Splits text into overlapping chunks.
 */
export function chunkText(text: string, documentId: string, chunkSize: number = 1000, overlap: number = 200): DocumentChunk[] {
  if (!text) return [];
  
  const chunks: DocumentChunk[] = [];
  let index = 0;
  let i = 0;
  
  while (i < text.length) {
    let end = i + chunkSize;
    
    // Attempt to not cut words in half
    if (end < text.length) {
      const nextSpace = text.indexOf(" ", end);
      const prevSpace = text.lastIndexOf(" ", end);
      
      // If there's a space close by, break there
      if (prevSpace > i && end - prevSpace < 50) {
        end = prevSpace;
      }
    } else {
      end = text.length;
    }

    const chunkText = text.substring(i, end).trim();
    if (chunkText.length > 0) {
      chunks.push({
        id: `${documentId}-chunk-${index}`,
        documentId,
        text: chunkText,
        index,
      });
      index++;
    }
    
    // Move forward by chunk size minus overlap, ensuring we advance
    i = end - overlap;
    if (i <= 0 || end === text.length) break;
  }
  
  return chunks;
}
