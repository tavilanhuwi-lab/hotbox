import { TIMELINE } from "@/lib/data";

export function TimelineSection() {
  return (
    <section id="timeline" className="relative py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-fire text-sm font-medium tracking-widest uppercase">04</span>
          <div className="h-px flex-1 bg-gradient-to-r from-fire/30 to-transparent max-w-[80px]" />
        </div>
        <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl font-bold text-warm-white mb-2">
          Timeline
        </h2>
        <p className="text-white/50 max-w-xl mb-12">
          From concept to 50+ stores in 4 months. Working backwards from a summer 2026 launch.
        </p>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-gradient-to-b from-fire/40 via-gold/30 to-transparent hidden sm:block" />

          <div className="space-y-6">
            {TIMELINE.map((item, i) => (
              <div key={item.month} className="relative flex gap-6 group">
                {/* Dot */}
                <div className="relative z-10 flex-shrink-0 mt-1">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                      item.status === "active"
                        ? "bg-fire/20 text-fire border border-fire/30 glow-fire"
                        : "bg-white/5 text-white/30 border border-white/10 group-hover:border-white/20"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`flex-1 p-5 rounded-xl border transition-all duration-300 ${
                    item.status === "active"
                      ? "bg-fire/5 border-fire/15"
                      : "bg-white/[0.02] border-white/5 group-hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-1">
                    <span className={`text-sm font-bold ${item.status === "active" ? "text-fire" : "text-gold"}`}>
                      {item.month}
                    </span>
                    {item.status === "active" && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider rounded-full bg-fire/15 text-fire border border-fire/20 animate-subtle-pulse">
                        <span className="w-1 h-1 rounded-full bg-fire" />
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-white/60 text-sm">{item.task}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
