"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const SCREENSHOTS = [
  "/ss/communication.jpeg",
  "/ss/SCR-20260223-nbwj.png",
  "/ss/SCR-20260223-ndix.png",
  "/ss/SCR-20260223-ndoj.png",
  "/ss/SCR-20260223-ndra.png",
  "/ss/SCR-20260223-ndtq.png",
];

export function ThankYouCarousel() {
  const [current, setCurrent] = useState(0);
  const total = SCREENSHOTS.length;

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % total);
    }, 4000);
    return () => clearInterval(id);
  }, [total]);

  const goPrev = () => setCurrent((c) => (c - 1 + total) % total);
  const goNext = () => setCurrent((c) => (c + 1) % total);

  return (
    <div className="min-w-[800px] w-full max-w-7xl px-2">
      <div className="relative min-h-[420px] w-full overflow-hidden rounded-xl border border-border bg-muted shadow-md sm:min-h-[480px]">
        <Image
          key={current}
          src={SCREENSHOTS[current]}
          alt={`Screenshot ${current + 1}`}
          fill
          className="object-contain transition-opacity duration-300"
          sizes="(max-width: 768px) 100vw, 1280px"
        />
        <button
          type="button"
          onClick={goPrev}
          className="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm transition-colors hover:bg-background"
          aria-label="Previous screenshot"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={goNext}
          className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm transition-colors hover:bg-background"
          aria-label="Next screenshot"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <div className="mt-2 flex justify-center gap-1.5">
        {SCREENSHOTS.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCurrent(i)}
            className={cn(
              "h-2 rounded-full transition-all",
              i === current ? "w-6 bg-primary" : "w-2 bg-muted-foreground/40 hover:bg-muted-foreground/60"
            )}
            aria-label={`Go to screenshot ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
