import { Card, CardContent } from "@/components/ui/card";
import { FINANCIALS, REVENUE_PHASES, STARTUP_COSTS } from "@/lib/data";

export function FinancialsSection() {
  return (
    <section id="financials" className="relative py-24 bg-gradient-to-b from-transparent via-fire/[0.02] to-transparent">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-3">
          <span className="text-fire text-sm font-medium tracking-widest uppercase">03</span>
          <div className="h-px flex-1 bg-gradient-to-r from-fire/30 to-transparent max-w-[80px]" />
        </div>
        <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl font-bold text-warm-white mb-2">
          Financial Model
        </h2>
        <p className="text-white/50 max-w-xl mb-12">
          Unit economics designed for convenience store margins. Break-even at {FINANCIALS.breakevenUnitsPerMonth.toLocaleString()} units/month.
        </p>

        {/* Unit economics highlight */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <MetricCard label="Production Cost" value={FINANCIALS.unitEconomics.productionCost} sub="per box" />
          <MetricCard label="Wholesale" value={FINANCIALS.unitEconomics.wholesale} sub="to CU/GS25" accent />
          <MetricCard label="Retail" value={FINANCIALS.unitEconomics.retail} sub="consumer pays" />
          <MetricCard label="Full Meal" value={FINANCIALS.unitEconomics.consumerMeal} sub="ramen + HOT-BOX" accent />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Revenue phases */}
          <Card className="bg-card/50 border-white/5">
            <CardContent className="p-6">
              <h3 className="font-bold text-warm-white mb-6 flex items-center gap-2">
                <span className="text-lg">📈</span> Revenue Phases (Base Case)
              </h3>
              <div className="space-y-4">
                {REVENUE_PHASES.map((phase) => (
                  <div key={phase.phase} className="relative p-4 rounded-xl bg-white/[0.02] border border-white/5">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono text-white/40 w-12">{phase.months}</span>
                        <span className="font-medium text-white/90">{phase.phase}</span>
                      </div>
                      <span
                        className={`text-sm font-bold ${
                          phase.status === "profit" ? "text-green-400" : phase.status === "breakeven" ? "text-gold" : "text-fire"
                        }`}
                      >
                        {phase.monthlyNet}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-white/40">
                      <span>{phase.stores} stores</span>
                      <span>{phase.unitsDay} units/store/day</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 rounded-xl bg-fire/5 border border-fire/10">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-white/60">Break-even</span>
                  <span className="text-sm font-bold text-fire">{FINANCIALS.breakeven}</span>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-sm text-white/60">Year 1 Cumulative</span>
                  <span className="text-sm font-bold text-gold">{FINANCIALS.year1Revenue}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Startup costs */}
          <Card className="bg-card/50 border-white/5">
            <CardContent className="p-6">
              <h3 className="font-bold text-warm-white mb-2 flex items-center gap-2">
                <span className="text-lg">💰</span> Startup Investment
              </h3>
              <p className="text-sm text-white/40 mb-6">
                Total: <span className="text-gold font-medium">{FINANCIALS.startupCost.low} — {FINANCIALS.startupCost.high}</span>{" "}
                <span className="text-white/30">({FINANCIALS.startupCost.usd})</span>
              </p>
              <div className="space-y-4">
                {STARTUP_COSTS.map((cost) => (
                  <div key={cost.category}>
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <span className="text-white/70">{cost.category}</span>
                      <span className="text-white/40 font-mono text-xs">
                        {cost.low} — {cost.high}
                      </span>
                    </div>
                    <div className="relative h-2 rounded-full bg-white/5 overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-fire/60 to-gold/60"
                        style={{ width: `${cost.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function MetricCard({ label, value, sub, accent }: { label: string; value: string; sub: string; accent?: boolean }) {
  return (
    <Card className={`bg-card/50 border-white/5 ${accent ? "glow-fire" : ""}`}>
      <CardContent className="p-5 text-center">
        <div className="text-xs text-white/40 uppercase tracking-wider mb-2">{label}</div>
        <div className={`text-2xl font-bold ${accent ? "text-fire" : "text-warm-white"}`}>{value}</div>
        <div className="text-xs text-white/30 mt-1">{sub}</div>
      </CardContent>
    </Card>
  );
}
