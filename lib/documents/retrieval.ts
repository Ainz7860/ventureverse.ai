import { DocumentMetadata } from "./processing";
import { SmartSearch } from "./search-index";

export interface RetrievalResult {
  documentId: string;
  documentName: string;
  chunkId: string;
  text: string;
  score: number;
}

export function retrieveRelevantContext(
  query: string,
  documents: DocumentMetadata[],
  topK: number = 5
): RetrievalResult[] {
  if (!query || documents.length === 0) return [];

  const searchEngine = new SmartSearch(documents);
  const results = searchEngine.search(query);

  const flatResults: RetrievalResult[] = [];

  for (const result of results) {
    for (const chunk of result.relevantChunks) {
      flatResults.push({
        documentId: result.document.id,
        documentName: result.document.fileName,
        chunkId: chunk.id,
        text: chunk.text,
        score: result.score // In reality, we'd want the individual chunk score, but this is fine for now
      });
    }
  }

  // Sort by score (which is document level currently + chunk level implicitly via order)
  // For simplicity, we just take the top K across all documents
  return flatResults.slice(0, topK);
}
