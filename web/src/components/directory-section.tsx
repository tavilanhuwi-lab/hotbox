import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DIRECTORY_SECTIONS } from "@/lib/data";
import { FolderOpen } from "lucide-react";

export function DirectorySection() {
  return (
    <section id="directory" className="relative py-24 bg-gradient-to-b from-transparent via-steam/[0.02] to-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-fire text-sm font-medium tracking-widest uppercase">07</span>
          <div className="h-px flex-1 bg-gradient-to-r from-fire/30 to-transparent max-w-[80px]" />
        </div>
        <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl font-bold text-warm-white mb-2">
          Project Directory
        </h2>
        <p className="text-white/50 max-w-xl mb-12">
          Complete file tree of the HOT-BOX blueprint. Every document, plan, and research track.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {DIRECTORY_SECTIONS.map((section) => (
            <Card key={section.title} className="bg-card/30 border-white/5 hover:border-steam/20 hover:bg-card/50 transition-all duration-300 group cursor-default">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-lg group-hover:bg-steam/10 transition-colors">
                      {section.icon}
                    </div>
                    <div>
                      <h3 className="font-medium text-warm-white text-sm">{section.title}</h3>
                      <code className="text-[11px] text-white/25 font-mono">{section.path}</code>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-[10px] uppercase tracking-wider bg-white/5 text-white/40 border-white/10">
                    {section.status}
                  </Badge>
                  <FolderOpen className="w-3.5 h-3.5 text-white/15 group-hover:text-steam/40 transition-colors" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* File tree */}
        <Card className="mt-8 bg-card/30 border-white/5">
          <CardContent className="p-6">
            <h3 className="text-sm font-bold text-warm-white mb-4 flex items-center gap-2">
              <span className="text-steam">$</span> Project Structure
            </h3>
            <pre className="text-xs text-white/40 font-mono leading-6 overflow-x-auto">
{`hotbox/
├── blueprint/
│   ├── README.md
│   ├── docs/
│   │   ├── pitch-deck/
│   │   │   └── 00-deck-structure.md
│   │   ├── financial-model/
│   │   │   ├── unit-economics.md
│   │   │   ├── startup-costs.md
│   │   │   └── revenue-projections.md
│   │   ├── operations/
│   │   │   ├── equipment-list.md
│   │   │   ├── food-safety.md
│   │   │   ├── production-process.md
│   │   │   └── supply-chain.md
│   │   └── product/
│   │       └── product-line.md
│   ├── marketing/
│   │   ├── brand-identity.md
│   │   └── launch-plan.md
│   ├── research/
│   │   ├── 01-market-size.md
│   │   ├── 02-consumer-behavior.md
│   │   ├── 03-competitive-landscape.md
│   │   ├── 04-food-safety-regulation.md
│   │   ├── 05-vacuum-seal-tech.md
│   │   ├── 06-supply-chain-pricing.md
│   │   ├── 07-retail-channel-strategy.md
│   │   ├── 08-viral-food-brands.md
│   │   ├── 09-pricing-psychology.md
│   │   └── 10-financial-benchmarks.md
│   └── assets/
└── web/  ← you are here`}
            </pre>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
