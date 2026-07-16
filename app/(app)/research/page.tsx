"use client";

import { useState } from "react";
import { useResearchStore } from "@/stores/research-store";
import { useProjectStore } from "@/stores/project-store";
import { ResearchResult, ResearchCategory } from "@/lib/research/types";
import { Button } from "@/components/design-system/ui/button";
import { Input } from "@/components/design-system/ui/input";
import { Card } from "@/components/design-system/ui/card";
import { Badge } from "@/components/design-system/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/design-system/ui/tabs";
import { Globe, Search, Clock, Bookmark, Loader2, Maximize2, Trash2, Building, LineChart, Cpu, Swords, FileText, BarChart3, Lightbulb, History } from "lucide-react";
import { format } from "date-fns";
import { ResearchInspector } from "@/components/research/research-inspector";
import { toast } from "sonner";
import { v4 as uuidv4 } from "uuid";

const CATEGORY_ICONS: Record<ResearchCategory, React.ReactNode> = {
  web: <Globe className="h-4 w-4" />,
  company: <Building className="h-4 w-4" />,
  industry: <LineChart className="h-4 w-4" />,
  technology: <Cpu className="h-4 w-4" />,
  competitor: <Swords className="h-4 w-4" />,
  finance: <BarChart3 className="h-4 w-4" />,
  market: <FileText className="h-4 w-4" />
};

export default function ResearchWorkspace() {
  const { activeProjectId } = useProjectStore();
  const { history, bookmarks, addToHistory, clearHistory, toggleBookmark, isBookmarked, cacheResult, getCachedResult, getProjectHistory } = useResearchStore();
  const projectHistory = getProjectHistory(activeProjectId || "");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ResearchCategory>("web");
  const [isSearching, setIsSearching] = useState(false);
  const [inspectingResult, setInspectingResult] = useState<ResearchResult | null>(null);

  const handleSearch = async (e?: React.FormEvent, forceQuery?: string, forceCategory?: ResearchCategory) => {
    if (e) e.preventDefault();
    
    const searchQ = forceQuery || query;
    const searchCat = forceCategory || category;
    
    if (!searchQ.trim()) return;

    setIsSearching(true);
    try {
      // 1. Add to history
      addToHistory({
        id: uuidv4(),
        query: searchQ,
        category: searchCat,
        timestamp: Date.now(),
        projectId: activeProjectId || undefined,
      });

      // 2. Check cache
      const cached = getCachedResult(searchQ);
      if (cached) {
        setInspectingResult(cached);
        setIsSearching(false);
        return;
      }

      // 3. Perform network search
      const res = await fetch("/api/v1/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: searchQ, category: searchCat })
      });

      if (!res.ok) {
        throw new Error("Failed to perform research");
      }

      const data = await res.json();
      
      // 4. Cache and view
      cacheResult(searchQ, data.result);
      setInspectingResult(data.result);

    } catch (error: any) {
      toast.error(error.message || "An error occurred during research");
    } finally {
      setIsSearching(false);
    }
  };

  const ResultCard = ({ result, isHistoryItem = false, historyQuery = "" }: { result?: ResearchResult, isHistoryItem?: boolean, historyQuery?: string }) => {
    if (isHistoryItem) {
      return (
        <Card className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors cursor-pointer group" onClick={() => handleSearch(undefined, historyQuery, category)}>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-muted rounded-md text-muted-foreground group-hover:text-primary transition-colors">
              <Clock className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-medium">{historyQuery}</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
            <Search className="h-4 w-4" />
          </Button>
        </Card>
      );
    }

    if (!result) return null;

    const bookmarked = isBookmarked(result.id);

    return (
      <Card className="p-5 flex flex-col hover:border-primary/50 transition-colors group">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary/10 text-primary rounded-md">
              {CATEGORY_ICONS[result.category]}
            </div>
            <div>
              <h3 className="font-semibold text-sm line-clamp-1">{result.query}</h3>
              <p className="text-xs text-muted-foreground mt-1">
                {format(new Date(result.timestamp), "MMM d, yyyy")}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className={`h-8 w-8 ${bookmarked ? "text-primary" : "text-muted-foreground"} hover:text-primary`}
            onClick={(e: React.MouseEvent) => {
              e.stopPropagation();
              toggleBookmark(result);
              toast.success(bookmarked ? "Bookmark removed" : "Bookmark added");
            }}
          >
            <Bookmark className={`h-4 w-4 ${bookmarked ? "fill-current" : ""}`} />
          </Button>
        </div>
        
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
          {result.summary}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
          <Badge variant="secondary" className="text-[10px] font-normal">
            {result.sources.length} Sources
          </Badge>
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 text-xs gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={() => setInspectingResult(result)}
          >
            <Maximize2 className="h-3 w-3" /> Inspect
          </Button>
        </div>
      </Card>
    );
  };

  return (
    <div className="h-full flex flex-col p-8 max-w-6xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Research & Intelligence</h1>
        <p className="text-muted-foreground mt-2">
          Gather market insights, analyze competitors, and fuel your mentor with external knowledge.
        </p>
      </div>

      <Tabs defaultValue="new" className="flex-1 flex flex-col">
        <TabsList className="w-fit mb-6">
          <TabsTrigger value="new" className="gap-2"><Search className="h-4 w-4"/> Search</TabsTrigger>
          <TabsTrigger value="history" className="gap-2"><Clock className="h-4 w-4"/> History</TabsTrigger>
          <TabsTrigger value="bookmarks" className="gap-2"><Bookmark className="h-4 w-4"/> Bookmarks</TabsTrigger>
        </TabsList>

        <TabsContent value="new" className="flex-1 flex flex-col mt-0 border-0 p-0 outline-none">
          <Card className="p-6 bg-muted/20 border-dashed">
            <form onSubmit={handleSearch} className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Ask anything (e.g. Compare Stripe vs Razorpay...)"
                  className="pl-9 bg-background"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  disabled={isSearching}
                />
              </div>
              <div className="flex gap-2">
                {(Object.keys(CATEGORY_ICONS) as ResearchCategory[]).map(cat => (
                  <Button
                    key={cat}
                    type="button"
                    variant={category === cat ? "default" : "secondary"}
                    size="icon"
                    className="w-10 h-10"
                    title={cat.charAt(0).toUpperCase() + cat.slice(1)}
                    onClick={() => setCategory(cat)}
                  >
                    {CATEGORY_ICONS[cat]}
                  </Button>
                ))}
              </div>
              <Button type="submit" disabled={isSearching || !query.trim()}>
                {isSearching ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                {isSearching ? "Searching..." : "Research"}
              </Button>
            </form>
          </Card>

          {/* Quick suggestions */}
          <div className="mt-8">
            <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Suggested Queries</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { q: "Compare OpenAI vs Anthropic", c: "competitor" },
                { q: "Current AI Market Trends 2026", c: "market" },
                { q: "Stripe business model analysis", c: "company" },
              ].map((item, i) => (
                <Card 
                  key={i} 
                  className="p-4 text-sm cursor-pointer hover:bg-muted/50 hover:border-primary/30 transition-all flex items-center gap-3"
                  onClick={() => {
                    setQuery(item.q);
                    setCategory(item.c as ResearchCategory);
                    handleSearch(undefined, item.q, item.c as ResearchCategory);
                  }}
                >
                  <Lightbulb className="h-4 w-4 text-primary" />
                  <span className="font-medium text-foreground/80">{item.q}</span>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="history" className="flex-1 mt-0 border-0 p-0 outline-none">
          <div className="flex items-center justify-between mt-8 mb-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <History className="h-5 w-5" />
              Recent Research
            </h2>
            {projectHistory.length > 0 && (
              <Button variant="ghost" size="sm" onClick={clearHistory}>
                Clear History
              </Button>
            )}
          </div>
          {projectHistory.length === 0 ? (
            <div className="text-center p-12 border rounded-xl border-dashed">
              <Clock className="h-8 w-8 mx-auto text-muted-foreground/50 mb-3" />
              <p className="text-muted-foreground">No search history yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 max-w-2xl">
              {projectHistory.map((h, i) => (
                <ResultCard key={i} isHistoryItem={true} historyQuery={h.query} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="bookmarks" className="flex-1 mt-0 border-0 p-0 outline-none">
           <div className="mb-4">
            <h2 className="text-lg font-semibold">Saved Intelligence</h2>
          </div>
          {bookmarks.length === 0 ? (
            <div className="text-center p-12 border rounded-xl border-dashed">
              <Bookmark className="h-8 w-8 mx-auto text-muted-foreground/50 mb-3" />
              <p className="text-muted-foreground">You haven&apos;t bookmarked any research yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bookmarks.map((b, i) => (
                <ResultCard key={b.id} result={b} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      <ResearchInspector 
        result={inspectingResult} 
        open={!!inspectingResult} 
        onOpenChange={(open) => !open && setInspectingResult(null)} 
      />
    </div>
  );
}
