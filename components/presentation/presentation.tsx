"use client";

import { useState, useCallback, useEffect } from "react";
import { ChevronRight, Home } from "lucide-react";
import { SLIDES } from "./slides";
import { SlideContent } from "./slide-content";
import { cn } from "@/lib/utils";

const TOTAL = SLIDES.length;

export function Presentation() {
  const [current, setCurrent] = useState(0);

  const goNext = useCallback(() => {
    setCurrent((c) => (c + 1) % TOTAL);
  }, []);

  const goPrev = useCallback(() => {
    setCurrent((c) => (c - 1 + TOTAL) % TOTAL);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev]);

  return (
    <div
      className="relative flex min-h-screen w-full flex-col"
      style={{ background: "var(--meridian-gradient)" }}
    >
      <div className="flex-1">
        <SlideContent
          index={current}
          onNavigateToSlide={setCurrent}
        />
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between border-t border-border bg-background px-6 py-4">
        <button
          type="button"
          onClick={() => setCurrent(0)}
          className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          aria-label="Go to home"
        >
          <Home className="h-4 w-4" />
          Home
        </button>

        <div className="flex flex-col items-center gap-1">
          <span className="text-xs text-muted-foreground">
            {current + 1} / {TOTAL}
          </span>
          <div className="flex items-center gap-1" role="tablist" aria-label="Slides">
            {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === current}
              aria-label={`Slide ${i + 1}: ${SLIDES[i].title}`}
              onClick={() => setCurrent(i)}
              className={cn(
                "h-2 rounded-full transition-all",
                i === current
                  ? "w-8 bg-primary"
                  : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
              )}
            />
          ))}
          </div>
        </div>

        <button
          type="button"
          onClick={goNext}
          className="inline-flex items-center gap-1 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          aria-label="Next slide"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
