"use client";

import { MentorMessage } from "@/stores/mentor-store";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Copy, Check, User, Bot, Sparkles } from "lucide-react";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { fadeUpVariants } from "@/lib/design-system/motion";

interface ChatMessageProps {
  message: MentorMessage;
  isStreaming?: boolean;
}

export function ChatMessage({ message, isStreaming }: ChatMessageProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";
  const reduceMotion = useReducedMotion();
  const isEmptyAssistant = !isUser && !message.content.trim();

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formattedTime = new Date(message.timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <motion.div
      variants={reduceMotion ? undefined : fadeUpVariants}
      initial={reduceMotion ? false : "hidden"}
      animate={reduceMotion ? undefined : "show"}
      className={cn("flex gap-3", isUser ? "flex-row-reverse" : "flex-row")}
    >
      <div
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border shadow-sm",
          isUser
            ? "bg-primary text-primary-foreground border-primary/30"
            : "bg-gradient-to-br from-primary/10 to-brand-accent/10 text-primary border-primary/20",
        )}
      >
        {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>
      <div
        className={cn(
          "group flex flex-col gap-1.5 max-w-[88%]",
          isUser ? "items-end" : "items-start",
        )}
      >
        <div
          className={cn(
            "rounded-2xl px-4 py-3 text-sm prose prose-sm max-w-none dark:prose-invert",
            isUser
              ? "bg-primary text-primary-foreground rounded-br-md prose-p:text-primary-foreground prose-strong:text-primary-foreground shadow-sm"
              : "bg-muted/60 text-foreground border border-border/50 shadow-sm rounded-bl-md backdrop-blur-sm",
          )}
        >
          {isUser ? (
            <div className="whitespace-pre-wrap leading-relaxed">{message.content}</div>
          ) : isEmptyAssistant && isStreaming ? (
            <div className="flex items-center gap-2 text-muted-foreground py-0.5">
              <span className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="h-1.5 w-1.5 rounded-full bg-primary/70"
                    animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
                  />
                ))}
              </span>
            </div>
          ) : (
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
          )}
        </div>
        <div
          className={cn(
            "flex items-center gap-2 text-[11px] text-muted-foreground opacity-0 transition-opacity duration-200 group-hover:opacity-100",
            isUser ? "flex-row-reverse" : "flex-row",
          )}
        >
          <span>{formattedTime}</span>
          {!isUser && message.content && (
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 hover:bg-muted hover:text-foreground transition-colors"
              aria-label="Copy message"
            >
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            </button>
          )}
          {!isUser && isStreaming && message.content && (
            <span className="inline-flex items-center gap-1 text-primary/70">
              <Sparkles className="h-3 w-3 animate-pulse-soft" />
              Streaming
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
