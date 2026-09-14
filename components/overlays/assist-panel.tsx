"use client";

import { useDecisionStore } from "@/stores/decision-store";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { Bot, PanelRightClose, PanelRight, X, Send, Trash2, Sparkles, Wrench, MessageSquare, Settings as SettingsIcon } from "lucide-react";
import { Button } from "@/components/design-system/ui/button";
import { ChatMessage } from "@/components/features/ai-mentor/chat-message";
import { Textarea } from "@/components/design-system/ui/textarea";
import { AIThinkingIndicator } from "@/components/design-system/ai/ai-thinking-indicator";
import { motion, AnimatePresence } from "framer-motion";
import { useMentorStore, LearningMode, getMentorThreadKey } from "@/stores/mentor-store";
import { MENTORS } from "@/lib/ai/mentors";
import { useDocumentStore } from "@/stores/document-store";
import { retrieveRelevantContext } from "@/lib/documents/retrieval";
import { useResearchStore } from "@/stores/research-store";
import { useReportStore } from "@/stores/report-store";
import { ReportType } from "@/lib/reports/types";
import { useProjectStore } from "@/stores/project-store";

const EMPTY_MESSAGES: any[] = [];

export function AssistPanel() {
  const { 
    isOpen, 
    isDocked, 
    togglePanel, 
    toggleDock, 
    messageHistory, 
    isGenerating, 
    setGenerating, 
    addMessage, 
    appendChunk,
    clearHistory,
    updateContext,
    context,
    mentorMemory,
    sessionMemory,
    setOpen,
    setLearningMode,
    setMentor,
    updatePersonalityOverride,
    updateTrust
  } = useMentorStore();

  const { getDecision } = useDecisionStore();
  const { history, getCachedResult } = useResearchStore();
  const { addReport } = useReportStore();
  const { activeProjectId } = useProjectStore();

  const [input, setInput] = useState("");
  const [activeTab, setActiveTab] = useState<"chat" | "toolbox" | "settings">("chat");
  const [previewText, setPreviewText] = useState("");
  const [isPreviewing, setIsPreviewing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Extract decision ID from pathname if present (e.g., /decisions/123/...)
  const decisionIdMatch = pathname.match(/\/decisions\/([^\/]+)/);
  const decisionId = decisionIdMatch ? decisionIdMatch[1] : null;
  const currentDecision = decisionId ? getDecision(decisionId) : null;

  // Key off the live project/decision IDs, not mentor context (which hydrates/syncs later).
  // Using a drifting context key made new messages disappear and the empty state return.
  const messagesKey = getMentorThreadKey(activeProjectId, decisionId);
  const messages = messageHistory[messagesKey] || EMPTY_MESSAGES;

  // Determine Smart Quick Actions based on pageContext
  const getQuickActions = () => {
    if (pathname.includes("/frame")) return ["Show missing assumptions", "Are my goals contradictory?", "Explain More"];
    if (pathname.includes("/strategies")) return ["Compare Strategies", "Generate Alternative", "Show Opportunities"];
    if (pathname.includes("/simulation")) return ["Explain ROI/CAC/LTV", "What if budget drops?", "Simplify"];
    if (pathname.includes("/tree")) return ["Explain Decision Branches", "Show Risks", "Advanced Version"];
    if (pathname.includes("/review")) return ["Create Action Plan", "Teach Beginner Version"];
    return ["Explain More", "Challenge This", "Create Action Plan"];
  };

  const quickActions = getQuickActions();

  // Update context when pathname or decision changes
  useEffect(() => {
    // Guard against unnecessary writes to prevent infinite render loops
    if (
      context.pageContext !== pathname ||
      context.currentProjectId !== activeProjectId ||
      context.currentDecisionId !== decisionId
    ) {
      updateContext({
        pageContext: pathname,
        currentProjectId: activeProjectId,
        currentDecisionId: decisionId,
        activeFeature: "Mentor UI"
      });
    }
  }, [
    pathname, 
    activeProjectId, 
    decisionId, 
    updateContext,
    context.pageContext,
    context.currentProjectId,
    context.currentDecisionId
  ]);

  // Live Preview generator
  useEffect(() => {
    if (activeTab !== "settings") return;
    
    setPreviewText("");
    const timer = setTimeout(async () => {
      setIsPreviewing(true);
      try {
        const payload = {
          prompt: "[PREVIEW_ONLY] Introduce yourself based on your current personality in exactly one sentence.",
          context: { ...context, mentorMemory, sessionMemory },
          messages: []
        };
        const res = await fetch("/api/v1/ai/assist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (res.body) {
          const reader = res.body.getReader();
          const decoder = new TextDecoder("utf-8");
          let full = "";
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            full += decoder.decode(value, { stream: true });
            setPreviewText(full);
          }
        }
      } catch (e) {
        setPreviewText("Preview failed to load.");
      } finally {
        setIsPreviewing(false);
      }
    }, 800);

    return () => clearTimeout(timer);
  }, [context, context.activeMentorId, context.personalityOverrides, activeTab, mentorMemory, sessionMemory]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle auto-resize of textarea
  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  };

  const handleSend = async (text: string = input) => {
    const trimmedInput = text.trim();
    if (!trimmedInput || isGenerating) return;

    setActiveTab("chat"); // Auto-switch to chat when sending
    setInput("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    addMessage({
      role: "user",
      content: trimmedInput,
    }, messagesKey);

    setGenerating(true);
    const aiMessageId = addMessage({
      role: "assistant",
      content: "",
    }, messagesKey);

    try {
      // 1. Intercept Report Generation Commands
      const reportIntentMatch = trimmedInput.match(/^(?:generate|create|prepare|write)\s+(?:a\s+|an\s+)?(.+?(?:report|analysis|plan|summary|deck|presentation|pitch|strategy|brief))/i);
      
      if (reportIntentMatch) {
        const inferredType = reportIntentMatch[1].trim();
        appendChunk(aiMessageId, `I'm generating your **${inferredType}** now using all available context. This will take a moment...\n\n`, messagesKey);
        
        const isPresentation = inferredType.toLowerCase().includes("deck") || inferredType.toLowerCase().includes("pitch") || inferredType.toLowerCase().includes("presentation");
        
        const currentDecisionData = currentDecision;
        const allDocs = useDocumentStore.getState().documents.filter(d => d.status === "ready");
        const readyDocsText = allDocs.map(d => `Document: ${d.fileName}\n${d.extractedText}`).join("\n\n");
        const recentResearches = history.slice(0, 5).map(h => getCachedResult(h.query)).filter(Boolean);
        const researchText = recentResearches.map(r => `Source: ${r!.query}\nSummary: ${r!.summary}`).join("\n\n");

        fetch("/api/v1/reports", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            options: {
              type: inferredType as ReportType,
              style: "Consulting Style",
              includeDecision: !!currentDecisionData,
              includeDocuments: allDocs.length > 0,
              includeResearch: recentResearches.length > 0,
            },
            contextData: {
              decision: currentDecisionData,
              documents: readyDocsText,
              research: researchText,
            }
          })
        }).then(async (res) => {
          if (!res.ok) throw new Error("API Error");
          const result = await res.json();
          const newReport = {
            id: (typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).substring(2)),
            title: inferredType.charAt(0).toUpperCase() + inferredType.slice(1),
            type: "Custom Report" as ReportType,
            format: isPresentation ? "presentation" as const : "document" as const,
            style: "Consulting Style",
            content: result,
            createdAt: Date.now(),
            updatedAt: Date.now(),
            generatedBy: "AI Mentor",
            isFavorite: false,
            isArchived: false,
          };
          addReport(newReport as any);
          appendChunk(aiMessageId, `✅ **Done!** I've created the report for you. You can view it in your [Report Library](/reports/${newReport.id}).`, messagesKey);
        }).catch(() => {
          appendChunk(aiMessageId, `❌ Sorry, I ran into an error generating that report.`, messagesKey);
        });
        
        setGenerating(false);
        return;
      }

      // 2. Standard Chat Processing
      const allDocs = useDocumentStore.getState().documents.filter(d => d.status === "ready");
      const searchResults = retrieveRelevantContext(trimmedInput, allDocs, 5);
      const documentContext = searchResults.length > 0 
        ? searchResults.map(r => `Document: ${r.documentName}\nContent: ${r.text}`).join("\n\n")
        : undefined;

      // Extract research context from recent history
      const recentResearches = history.slice(0, 3).map(h => getCachedResult(h.query)).filter(Boolean);
      const researchContext = recentResearches.length > 0
        ? recentResearches.map(r => `Source: ${r!.query}\nSummary: ${r!.summary}\nKey Insights: ${r!.keyInsights.join(", ")}`).join("\n\n")
        : undefined;

      const payload = { 
        prompt: trimmedInput, 
        context: {
          ...context,
          decisionData: currentDecision,
          mentorMemory,
          sessionMemory,
          documentContext,
          researchContext
        },
        messages: useMentorStore.getState().messageHistory[messagesKey]?.map(m => ({ role: m.role, content: m.content })) || [],
      };

      const res = await fetch("/api/v1/ai/assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to connect to Mentor API");
      if (!res.body) throw new Error("No response body");

      const reader = res.body.getReader();
      const decoder = new TextDecoder("utf-8");

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value, { stream: true });
        appendChunk(aiMessageId, chunk, messagesKey);
      }
    } catch (error) {
      appendChunk(aiMessageId, "\n\n*(Error generating response. Please check your AI provider configuration.)*", messagesKey);
    } finally {
      setGenerating(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    setGenerating(false);
  }, [setGenerating]);

  if (!isMounted) {
    return null;
  }

  if (!isOpen && isDocked) return null;

  return (
    <motion.div
      initial={false}
      animate={{
        x: isDocked ? 0 : isOpen ? 0 : "100%",
        opacity: isDocked ? 1 : isOpen ? 1 : 0,
      }}
      transition={{ type: "spring", stiffness: 320, damping: 28, mass: 0.9 }}
      className={cn(
        "flex flex-col border-l border-border glass-panel shadow-2xl z-overlay overflow-hidden",
        isOpen ? "pointer-events-auto" : "pointer-events-none",
        isDocked
          ? isOpen ? "w-80 md:w-96 shrink-0 relative h-full min-h-0 max-h-screen" : "hidden"
          : "fixed inset-y-0 right-0 w-80 md:w-96",
      )}
    >
      {/* Subtle glow border top/left */}
      <div className="absolute inset-y-0 left-0 w-[1px] bg-gradient-to-b from-transparent via-primary/30 to-transparent pointer-events-none" />

      {/* Header */}
      <div className="flex h-16 items-center justify-between border-b border-border/50 px-4 shrink-0 bg-background/50 backdrop-blur-md relative z-10">
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-brand-accent/20 border border-primary/30 shadow-glow overflow-hidden">
            <motion.div
              className="absolute inset-0"
              animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
              transition={{ duration: 10, ease: "linear", repeat: Infinity }}
              style={{
                background: "radial-gradient(circle at 50% 50%, hsl(var(--primary) / 0.4), transparent)",
                backgroundSize: "200% 200%"
              }}
            />
            <span className="relative z-10">{MENTORS[context.activeMentorId]?.avatar || <Bot className="h-5 w-5 text-primary drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]" />}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-foreground">{MENTORS[context.activeMentorId]?.name || "AI Mentor"}</span>
            <span className="text-[10px] uppercase tracking-widest text-primary/80 font-semibold flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              {context.trustLevel > 70 ? "Intimate Partner" : context.trustLevel > 30 ? "Trusted Advisor" : "New Acquaintance"}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => clearHistory(messagesKey)}
            title="Clear Chat"
            className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleDock}
            title={isDocked ? "Undock Panel" : "Dock Panel"}
            className="h-8 w-8 hidden md:flex hover:bg-primary/10 hover:text-primary rounded-lg transition-colors"
          >
            {isDocked ? <PanelRightClose className="h-4 w-4" /> : <PanelRight className="h-4 w-4" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={togglePanel}
            className="h-8 w-8 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border/50 bg-background/40 p-2 gap-1.5 shrink-0 relative z-10">
        {[
          { id: "chat", icon: MessageSquare, label: "Chat" },
          { id: "toolbox", icon: Wrench, label: "Toolbox" },
          { id: "settings", icon: SettingsIcon, label: "Settings" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className="relative flex-1 h-9 flex items-center justify-center gap-1.5 text-xs font-semibold rounded-lg transition-colors focus-visible:outline-none"
          >
            {activeTab === tab.id && (
              <motion.span
                layoutId="mentor-tab-active"
                className="absolute inset-0 bg-primary/15 border border-primary/25 rounded-lg"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className={cn("relative z-10 flex items-center gap-1.5", activeTab === tab.id ? "text-primary" : "text-muted-foreground hover:text-foreground")}>
              <tab.icon className="w-3.5 h-3.5" />
              {tab.label}
            </span>
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 min-h-0 overflow-y-auto relative z-0">
        {/* Subtle grid background */}
        <div className="absolute inset-0 grid-bg opacity-[0.03] pointer-events-none" />

        <AnimatePresence mode="wait">
          {activeTab === "chat" ? (
            <motion.div
              key="chat"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col h-full p-4 space-y-5"
            >
              {messages.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center space-y-6 px-2">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="relative"
                  >
                    <div className="absolute inset-0 rounded-full bg-primary/20 blur-3xl" />
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-brand-accent/10 shadow-[0_0_40px_-10px_rgba(59,130,246,0.5)]">
                      <Bot className="h-10 w-10 text-primary drop-shadow-[0_0_8px_rgba(59,130,246,1)]" />
                    </div>
                  </motion.div>
                  <div className="space-y-2">
                    <p className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-brand-accent">Ready to assist.</p>
                    <p className="text-sm text-muted-foreground leading-relaxed max-w-[240px]">
                      Ask for strategic advice, explanations, or context on your current business decisions.
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2 pt-2">
                    {quickActions.slice(0, 3).map((action, i) => (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        key={i}
                        onClick={() => handleSend(action)}
                        className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-semibold text-primary/90 hover:bg-primary/20 hover:text-primary transition-colors shadow-sm"
                      >
                        {action}
                      </motion.button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((msg) => {
                  const isLastAssistant =
                    msg.role === "assistant" &&
                    msg.id === messages[messages.length - 1]?.id;
                  const isStreamingThis =
                    isGenerating && isLastAssistant && !msg.content.trim();
                  return (
                    <ChatMessage
                      key={msg.id}
                      message={msg}
                      isStreaming={isStreamingThis || (isGenerating && isLastAssistant)}
                    />
                  );
                })
              )}
              {isGenerating && messages.length > 0 && messages[messages.length - 1]?.content && (
                <AIThinkingIndicator label="Mentor is thinking..." variant="compact" />
              )}
              <div ref={messagesEndRef} className="pb-2" />
            </motion.div>
          ) : activeTab === "toolbox" ? (
            <motion.div
              key="toolbox"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col h-full p-4 space-y-6"
            >
              <div>
                <h3 className="text-xs font-bold mb-3 text-muted-foreground uppercase tracking-widest">Reports</h3>
                <div className="flex flex-col gap-2">
                  {["Generate Executive Summary", "Generate SWOT Analysis", "Generate Risk Report", "Generate Action Plan"].map(action => (
                    <Button key={action} variant="secondary" size="sm" className="justify-start text-xs font-medium border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all group" onClick={() => handleSend(action)}>
                      <Sparkles className="w-3.5 h-3.5 mr-2 text-primary/60 group-hover:text-primary transition-colors" />
                      {action.replace("Generate ", "")}
                    </Button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xs font-bold mb-3 text-muted-foreground uppercase tracking-widest">Explainers</h3>
                <div className="flex flex-col gap-2">
                  {["Explain Business Metrics (ROI, CAC, LTV, etc.)", "Explain Current Decision", "Explain Decision Tree"].map(action => (
                    <Button key={action} variant="secondary" size="sm" className="justify-start text-xs font-medium border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all group" onClick={() => handleSend(action)}>
                      <Bot className="w-3.5 h-3.5 mr-2 text-primary/60 group-hover:text-primary transition-colors" />
                      {action.replace("Explain ", "")}
                    </Button>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : activeTab === "settings" ? (
            <motion.div
              key="settings"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col h-full p-4 space-y-6"
            >
              <div>
                <h3 className="text-xs font-bold mb-4 text-muted-foreground uppercase tracking-widest">Mentor Configuration</h3>
                
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-foreground">Select Mentor</label>
                    <select 
                      value={context.activeMentorId}
                      onChange={(e) => setMentor(e.target.value)}
                      className="w-full text-sm bg-card border border-border/80 rounded-lg px-3 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                    >
                      {Object.values(MENTORS).map(mentor => (
                        <option key={mentor.id} value={mentor.id}>{mentor.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-border/50">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-semibold text-foreground">Trust Level (Demo)</label>
                      <span className="text-xs font-mono font-medium text-primary bg-primary/10 px-2 py-0.5 rounded">{context.trustLevel}%</span>
                    </div>
                    <input type="range" min="0" max="100" value={context.trustLevel} onChange={(e) => updateTrust(Number(e.target.value) - context.trustLevel)} className="w-full accent-primary" />
                  </div>

                  <div className="space-y-4 pt-4 border-t border-border/50">
                    <h4 className="text-xs font-semibold">Personality Overrides</h4>
                    <div className="space-y-4">
                      {['humor', 'sarcasm', 'formality'].map(trait => {
                        const val = context.personalityOverrides[trait as keyof typeof context.personalityOverrides] ?? MENTORS[context.activeMentorId]?.personalityMetrics[trait as keyof typeof MENTORS[string]['personalityMetrics']] ?? 0;
                        return (
                          <div key={trait} className="space-y-2">
                            <div className="flex justify-between items-center">
                              <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{trait}</label>
                              <span className="text-[10px] font-mono text-muted-foreground">{val}%</span>
                            </div>
                            <input type="range" min="0" max="100" value={val} onChange={(e) => updatePersonalityOverride(trait as any, Number(e.target.value))} className="w-full accent-primary h-1.5 bg-muted rounded-full appearance-none" />
                          </div>
                        )
                      })}
                    </div>
                  </div>

                </div>
              </div>

              <div className="mt-4 p-4 bg-card/50 rounded-xl border border-primary/20 relative overflow-hidden group hover:border-primary/40 transition-colors">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-brand-accent/5 pointer-events-none" />
                <h4 className="relative text-[10px] font-bold uppercase text-primary mb-2 tracking-widest flex items-center gap-1.5">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                  Live Preview
                </h4>
                <p className="relative text-sm text-foreground/90 italic min-h-[40px] leading-relaxed">
                  {isPreviewing && !previewText ? (
                    <AIThinkingIndicator label="Synthesizing personality..." variant="compact" />
                  ) : (
                    `"${previewText || "..."}"`
                  )}
                </p>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Input Area */}
      {activeTab === "chat" && (
        <div className="border-t border-border/50 bg-background/60 backdrop-blur-xl shrink-0 p-4 relative z-20 shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.3)]">
            {messages.length > 0 && !isGenerating && (
              <div className="flex gap-2 overflow-x-auto pb-3 mb-1 no-scrollbar">
                {quickActions.map((action, i) => (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    key={i}
                    onClick={() => handleSend(action)}
                    className="whitespace-nowrap rounded-full border border-primary/20 bg-card/80 px-3 py-1.5 text-xs font-semibold text-primary/80 hover:bg-primary/10 hover:text-primary transition-colors flex items-center gap-1.5 shadow-sm"
                  >
                    <Sparkles className="h-3 w-3" />
                    {action}
                  </motion.button>
                ))}
              </div>
            )}

            <div 
              className={cn(
                "flex items-end gap-2 bg-card/80 backdrop-blur-sm p-1.5 rounded-2xl border transition-all duration-300 relative",
                input.trim() 
                  ? "border-primary/50 shadow-[0_0_20px_-5px_rgba(59,130,246,0.3)] ring-1 ring-primary/20" 
                  : "border-border/60 hover:border-primary/30"
              )}
            >
              <Textarea
                ref={textareaRef}
                value={input}
                onChange={handleInput}
                onKeyDown={handleKeyDown}
                placeholder="Ask for advice..."
                className="min-h-[40px] max-h-[150px] w-full resize-none border-0 bg-transparent py-3 px-3 text-foreground caret-primary placeholder:text-muted-foreground/60 focus-visible:ring-0 shadow-none text-sm font-medium"
                rows={1}
              />
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="icon"
                  className={cn(
                    "h-10 w-10 shrink-0 rounded-xl transition-all duration-300 relative overflow-hidden",
                    input.trim() && !isGenerating
                      ? "bg-gradient-to-tr from-primary to-brand-accent text-white shadow-lg border border-white/10"
                      : "bg-muted text-muted-foreground opacity-50",
                  )}
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isGenerating}
                >
                  {input.trim() && !isGenerating && (
                    <motion.div 
                      className="absolute inset-0 bg-white/20"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    />
                  )}
                  <Send className={cn("h-4 w-4 relative z-10", input.trim() && !isGenerating && "translate-x-[-1px] translate-y-[1px]")} />
                </Button>
              </motion.div>
            </div>
        </div>
      )}
    </motion.div>
  );
}
