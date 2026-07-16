import { DocumentMetadata, DocumentChunk } from "./processing";

export interface SearchFilters {
  tags?: string[];
  category?: string;
  isFavorite?: boolean;
  collectionId?: string;
}

export interface SearchResult {
  document: DocumentMetadata;
  score: number;
  relevantChunks: DocumentChunk[];
}

/**
 * Tokenizes text, lowercases, and removes punctuation.
 */
function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .split(/\s+/)
    .filter((t) => t.length > 2); // Ignore very short words
}

/**
 * Calculates Term Frequency (TF)
 */
function calculateTF(term: string, tokens: string[]): number {
  let count = 0;
  for (const t of tokens) {
    if (t === term) count++;
  }
  return count / tokens.length;
}

/**
 * Calculates Inverse Document Frequency (IDF)
 */
function calculateIDF(term: string, allTokenSets: string[][]): number {
  let docsWithTerm = 0;
  for (const tokens of allTokenSets) {
    if (tokens.includes(term)) docsWithTerm++;
  }
  return Math.log(allTokenSets.length / (1 + docsWithTerm));
}

/**
 * SmartSearch Engine
 * In-memory search engine combining Metadata filtering and BM25-ish full-text search.
 */
export class SmartSearch {
  private documents: DocumentMetadata[];

  constructor(documents: DocumentMetadata[]) {
    this.documents = documents;
  }

  /**
   * Search across the Knowledge Base
   */
  public search(query: string, filters?: SearchFilters): SearchResult[] {
    let filteredDocs = this.documents.filter(doc => doc.status === "ready");

    // Apply metadata filters
    if (filters) {
      if (filters.category) {
        filteredDocs = filteredDocs.filter(d => d.category === filters.category);
      }
      if (filters.isFavorite !== undefined) {
        filteredDocs = filteredDocs.filter(d => d.isFavorite === filters.isFavorite);
      }
      if (filters.collectionId) {
        filteredDocs = filteredDocs.filter(d => d.collectionId === filters.collectionId);
      }
      if (filters.tags && filters.tags.length > 0) {
        filteredDocs = filteredDocs.filter(d => 
          filters.tags!.every(tag => d.tags.includes(tag))
        );
      }
    }

    // If no query, return filtered documents ranked by date (newest first)
    if (!query.trim()) {
      return filteredDocs
        .sort((a, b) => new Date(b.uploadTime).getTime() - new Date(a.uploadTime).getTime())
        .map(doc => ({
          document: doc,
          score: 1,
          relevantChunks: doc.chunks.slice(0, 3) // Return first few chunks as preview
        }));
    }

    const queryTokens = tokenize(query);
    if (queryTokens.length === 0) return [];

    // Pre-calculate document tokens for IDF
    const allChunkTokens = filteredDocs.flatMap(d => d.chunks.map(c => tokenize(c.text)));
    const idfCache: Record<string, number> = {};
    for (const term of queryTokens) {
      idfCache[term] = calculateIDF(term, allChunkTokens);
    }

    const results: SearchResult[] = [];

    for (const doc of filteredDocs) {
      let docScore = 0;
      const scoredChunks: { chunk: DocumentChunk; score: number }[] = [];

      // Add points for metadata match (filename, category, tags)
      const docString = `${doc.fileName} ${doc.category || ""} ${doc.tags.join(" ")}`.toLowerCase();
      if (docString.includes(query.toLowerCase())) {
        docScore += 5; // Heavy weight for title/metadata exact match
      }

      for (const term of queryTokens) {
        if (docString.includes(term)) {
          docScore += 1;
        }
      }

      for (const chunk of doc.chunks) {
        const chunkTokens = tokenize(chunk.text);
        let chunkScore = 0;

        for (const term of queryTokens) {
          const tf = calculateTF(term, chunkTokens);
          chunkScore += tf * idfCache[term];
        }

        // Phrase matching boost
        if (query.length > 5 && chunk.text.toLowerCase().includes(query.toLowerCase())) {
          chunkScore += 5;
        }

        if (chunkScore > 0) {
          scoredChunks.push({ chunk, score: chunkScore });
          docScore += chunkScore;
        }
      }

      if (docScore > 0) {
        // Sort chunks by score descending
        scoredChunks.sort((a, b) => b.score - a.score);
        
        results.push({
          document: doc,
          score: docScore,
          relevantChunks: scoredChunks.slice(0, 5).map(sc => sc.chunk) // Take top 5 chunks
        });
      }
    }

    return results.sort((a, b) => b.score - a.score);
  }
}
