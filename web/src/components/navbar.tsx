"use client";

import { useState, useEffect } from "react";
import { Flame } from "lucide-react";

const NAV_LINKS = [
  { label: "Overview", href: "#overview" },
  { label: "Products", href: "#products" },
  { label: "Financials", href: "#financials" },
  { label: "Timeline", href: "#timeline" },
  { label: "Team", href: "#team" },
  { label: "Marketing", href: "#marketing" },
  { label: "Directory", href: "#directory" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = NAV_LINKS.map((l) => l.href.replace("#", ""));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0A0A0A]/90 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-fire/10 flex items-center justify-center group-hover:bg-fire/20 transition-colors">
            <Flame className="w-4 h-4 text-fire" />
          </div>
          <span className="font-[var(--font-heading)] font-bold text-lg tracking-wider text-warm-white">
            HOT-BOX
          </span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`px-3 py-1.5 text-sm rounded-md transition-all duration-200 ${
                active === link.href.replace("#", "")
                  ? "text-fire bg-fire/10"
                  : "text-white/50 hover:text-white/80 hover:bg-white/5"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full bg-fire/10 text-fire border border-fire/20 animate-subtle-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-fire" />
            PRE-LAUNCH
          </span>
        </div>
      </div>
    </nav>
  );
}
