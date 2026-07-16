"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutDashboard, ListChecks, FlaskConical, Compass } from "lucide-react";
import { OnboardingShell } from "@/components/features/onboarding/onboarding-shell";
import { useOnboarding } from "@/components/features/onboarding/onboarding-provider";
import { TOUR_SLIDES } from "@/lib/onboarding/constants";

const icons = { LayoutDashboard, ListChecks, FlaskConical, Compass };

export function TourStep() {
  const router = useRouter();
  const { update } = useOnboarding();
  const [index, setIndex] = useState(0);
  const slide = TOUR_SLIDES[index];
  const Icon = icons[slide.icon];
  const isLast = index === TOUR_SLIDES.length - 1;

  const handleNext = () => {
    if (isLast) {
      update({ tourCompleted: true });
      router.push("/onboarding/mentor");
    } else {
      setIndex((i) => i + 1);
    }
  };

  return (
    <OnboardingShell
      stepKey={`tour-${index}`}
      title="Quick product tour"
      subtitle="See how VentureVerse works — it's not a chatbot."
      why="Knowing the layout removes the fear of a blank screen on day one."
      nextLabel={isLast ? "Meet your mentor" : "Next slide"}
      onNext={handleNext}
    >
      <div className="rounded-xl border bg-card p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between text-caption text-muted-foreground">
          <span>
            Slide {index + 1} of {TOUR_SLIDES.length}
          </span>
          <div className="flex gap-1" aria-hidden="true">
            {TOUR_SLIDES.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 w-6 rounded-full ${i === index ? "bg-primary" : "bg-muted"}`}
              />
            ))}
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
              <Icon className="h-7 w-7 text-primary" aria-hidden="true" />
            </div>
            <h2 className="text-h2 font-semibold">{slide.title}</h2>
            <p className="text-body-sm text-muted-foreground">{slide.description}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </OnboardingShell>
  );
}
