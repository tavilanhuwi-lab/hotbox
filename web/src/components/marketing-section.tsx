import { Card, CardContent } from "@/components/ui/card";
import { MARKETING_PHASES } from "@/lib/data";

export function MarketingSection() {
  return (
    <section id="marketing" className="relative py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-fire text-sm font-medium tracking-widest uppercase">06</span>
          <div className="h-px flex-1 bg-gradient-to-r from-fire/30 to-transparent max-w-[80px]" />
        </div>
        <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl font-bold text-warm-white mb-2">
          Marketing Engine
        </h2>
        <p className="text-white/50 max-w-xl mb-12">
          Zero-cost founder-led content strategy. AI-generated content + organic social = unfair edge.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {MARKETING_PHASES.map((phase, i) => (
            <Card key={phase.phase} className="bg-card/50 border-white/5 hover:border-fire/10 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-warm-white text-sm">{phase.phase}</h3>
                    <div className="text-fire text-xs font-mono mt-1">{phase.weeks}</div>
                  </div>
                  <span className="text-xs text-white/30 font-mono">
                    {String(i).padStart(2, "0")}
                  </span>
                </div>
                <p className="text-gold text-xs font-medium mb-4">{phase.goal}</p>
                <div className="space-y-2">
                  {phase.items.map((item) => (
                    <div key={item} className="flex items-start gap-2 text-xs text-white/50">
                      <span className="w-1 h-1 rounded-full bg-fire/50 mt-1.5 flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
