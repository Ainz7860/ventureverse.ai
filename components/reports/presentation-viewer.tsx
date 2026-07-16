"use client";

import { useState } from "react";
import { PresentationSlide } from "@/lib/reports/types";
import { Card, CardContent } from "@/components/design-system/ui/card";
import { Button } from "@/components/design-system/ui/button";
import { ChevronLeft, ChevronRight, LayoutGrid, MonitorPlay } from "lucide-react";

interface PresentationViewerProps {
  slides: PresentationSlide[];
}

export function PresentationViewer({ slides }: PresentationViewerProps) {
  const [viewMode, setViewMode] = useState<"grid" | "slideshow">("grid");
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!slides || slides.length === 0) {
    return <div className="text-center py-10 text-muted-foreground">No slides available.</div>;
  }

  const nextSlide = () => setCurrentIndex((prev) => Math.min(prev + 1, slides.length - 1));
  const prevSlide = () => setCurrentIndex((prev) => Math.max(prev - 1, 0));

  if (viewMode === "slideshow") {
    const currentSlide = slides[currentIndex];
    return (
      <div className="flex flex-col h-full min-h-[500px]">
        <div className="flex justify-between items-center mb-4">
          <Button variant="secondary" size="sm" onClick={() => setViewMode("grid")}>
            <LayoutGrid className="w-4 h-4 mr-2" /> View All
          </Button>
          <span className="text-sm text-muted-foreground">Slide {currentIndex + 1} of {slides.length}</span>
          <div className="space-x-2">
            <Button variant="secondary" size="icon" onClick={prevSlide} disabled={currentIndex === 0}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="secondary" size="icon" onClick={nextSlide} disabled={currentIndex === slides.length - 1}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <Card className="flex-1 flex flex-col justify-center border-2 border-border shadow-md">
          <CardContent className="p-12 md:p-24 space-y-8">
            <h2 className="text-4xl font-bold tracking-tight">{currentSlide.title}</h2>
            <ul className="space-y-4 text-xl">
              {currentSlide.bullets.map((bullet, i) => (
                <li key={i} className="flex items-start">
                  <span className="mr-3 text-primary">•</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {currentSlide.speakerNotes && (
          <div className="mt-6 p-4 bg-muted/50 rounded-lg">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Speaker Notes</h4>
            <p className="text-sm text-muted-foreground">{currentSlide.speakerNotes}</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Presentation Outline ({slides.length} slides)</h3>
        <Button variant="secondary" size="sm" onClick={() => {
          setCurrentIndex(0);
          setViewMode("slideshow");
        }}>
          <MonitorPlay className="w-4 h-4 mr-2" /> Start Slideshow
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {slides.map((slide, index) => (
          <Card key={slide.id} className="cursor-pointer hover:border-primary transition-colors overflow-hidden flex flex-col" onClick={() => {
            setCurrentIndex(index);
            setViewMode("slideshow");
          }}>
            <div className="bg-muted p-2 border-b text-xs text-muted-foreground font-mono flex justify-between">
              <span>SLIDE {index + 1}</span>
            </div>
            <CardContent className="p-6 space-y-4 flex-1">
              <h4 className="font-semibold text-lg leading-tight">{slide.title}</h4>
              <ul className="text-sm text-muted-foreground space-y-1 pl-4 list-disc marker:text-primary/50">
                {slide.bullets.slice(0, 3).map((b, i) => (
                  <li key={i} className="line-clamp-2">{b}</li>
                ))}
                {slide.bullets.length > 3 && (
                  <li className="list-none text-xs italic opacity-70 mt-2">+{slide.bullets.length - 3} more</li>
                )}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
