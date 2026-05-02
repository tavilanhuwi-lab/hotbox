import { Flame } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-fire/10 flex items-center justify-center">
              <Flame className="w-3.5 h-3.5 text-fire" />
            </div>
            <span className="font-[var(--font-heading)] font-bold text-sm tracking-wider text-white/60">
              HOT-BOX
            </span>
            <span className="text-white/20 text-xs">|</span>
            <span className="text-white/30 text-xs">Level Up Your Ramen</span>
          </div>

          <div className="flex items-center gap-6 text-xs text-white/30">
            <span>UB, Mongolia</span>
            <span>•</span>
            <span>Summer 2026</span>
            <span>•</span>
            <span>Pre-Launch</span>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-[11px] text-white/20">
            Internal project briefing — Not for public distribution
          </p>
        </div>
      </div>
    </footer>
  );
}
