"use client";

import { motion } from "framer-motion";
import { FolderPlus } from "lucide-react";
import { CreateDecisionModal } from "./create-decision-modal";
import { Button } from "@/components/design-system/ui/button";

export function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-primary/20 bg-primary/5 px-6 py-24 text-center sm:px-12"
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary mb-6 shadow-sm">
        <FolderPlus className="h-10 w-10" />
      </div>
      <h3 className="text-2xl font-bold tracking-tight text-foreground">No decisions yet</h3>
      <p className="mt-2 mb-8 max-w-sm text-center text-body text-muted-foreground leading-relaxed">
        The Decision Hub is your workspace for analyzing choices. Create your first decision to get AI-powered insights and framework recommendations.
      </p>
      
      <CreateDecisionModal>
        <Button size="lg" className="shadow-md hover:shadow-lg transition-all rounded-full px-8">
          Start Your First Decision
        </Button>
      </CreateDecisionModal>
    </motion.div>
  );
}
