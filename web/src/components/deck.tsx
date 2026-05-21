"use client";

import { Children, isValidElement, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface SlideMeta {
  id: string;
  label: string;
}

interface DeckProps {
  meta: SlideMeta[];
  children: React.ReactNode;
}

export function Deck({ meta, children }: DeckProps) {
  const slides = Children.toArray(children).filter(isValidElement);
  const total = slides.length;
  const [i, setI] = useState(0);

  const go = (n: number) => setI(Math.max(0, Math.min(total - 1, n)));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "PageDown") go(i + 1);
      if (e.key === "ArrowLeft" || e.key === "PageUp") go(i - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [i]);

  const current = meta[i];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-4 px-6">
          <div className="flex items-center gap-2.5">
            <div className="size-2 rounded-full bg-primary" aria-hidden />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-foreground">
              HOT-BOX
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              / Investor Deck v2
            </span>
          </div>
          <div className="hidden items-center gap-1 md:flex">
            {meta.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => go(idx)}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  idx === i
                    ? "w-8 bg-primary"
                    : idx < i
                    ? "w-3 bg-foreground/40"
                    : "w-3 bg-border",
                )}
                aria-label={`Go to slide ${idx + 1}: ${s.label}`}
              />
            ))}
          </div>
          <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
            {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>
      </header>

      <main className="flex-1">
        <div key={current?.id} className="slide-enter mx-auto max-w-6xl px-6 py-10 sm:py-14 lg:py-20">
          <div className="mb-6 flex items-center gap-3">
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              {String(i + 1).padStart(2, "0")} — {current?.label}
            </span>
          </div>
          {slides[i]}
        </div>
      </main>

      <footer className="sticky bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
          <Button
            variant="outline"
            size="lg"
            onClick={() => go(i - 1)}
            disabled={i === 0}
          >
            <ChevronLeft data-icon="inline-start" />
            Previous
          </Button>
          <span className="hidden text-xs text-muted-foreground sm:block">
            Use arrow keys to navigate
          </span>
          <Button
            size="lg"
            onClick={() => go(i + 1)}
            disabled={i === total - 1}
          >
            Next
            <ChevronRight data-icon="inline-end" />
          </Button>
        </div>
      </footer>
    </div>
  );
}
