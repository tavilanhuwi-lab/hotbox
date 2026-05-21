"use client";

import { useEffect, useState } from "react";
import { Flame } from "lucide-react";

import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Худалдан авагч", href: "#buyer" },
  { label: "Бүтээгч", href: "#builder" },
  { label: "Тооцоолол", href: "#financials" },
  { label: "Нээлт", href: "#launch" },
  { label: "Дутуу зүйлс", href: "#missing" },
];

const SECTION_IDS = [
  "missing",
  "global-market",
  "marketing",
  "team",
  "equipment",
  "launch",
  "financials",
  "builder",
  "buyer",
  "overview",
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("overview");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);

      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= 128) {
          setActive(id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "border-b border-white/10 bg-background/95 shadow-lg shadow-black/20 backdrop-blur-xl" : "bg-background/50 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#overview" className="flex min-w-0 items-center gap-2">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <Flame aria-hidden="true" />
          </span>
          <span className="truncate font-heading text-lg font-bold tracking-wide text-warm-white">
            HOT-BOX
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const id = link.href.replace("#", "");
            return (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm transition-colors",
                  active === id
                    ? "bg-primary/12 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <a
          href="#builder"
          className="max-w-[46vw] truncate rounded-md border border-primary/25 bg-primary/10 px-3 py-1.5 text-xs font-medium uppercase tracking-wide text-primary transition-colors hover:bg-primary/15 sm:max-w-none"
        >
          Туршилтын угсралт
        </a>
      </div>
    </nav>
  );
}
