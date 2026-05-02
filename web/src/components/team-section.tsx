import { Card, CardContent } from "@/components/ui/card";
import { TEAM } from "@/lib/data";

export function TeamSection() {
  return (
    <section id="team" className="relative py-24 bg-gradient-to-b from-transparent via-gold/[0.02] to-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-fire text-sm font-medium tracking-widest uppercase">05</span>
          <div className="h-px flex-1 bg-gradient-to-r from-fire/30 to-transparent max-w-[80px]" />
        </div>
        <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl font-bold text-warm-white mb-2">
          Core Team
        </h2>
        <p className="text-white/50 max-w-xl mb-12">
          Family-powered operation with FMCG marketing expertise and food science credentials.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TEAM.map((member) => (
            <Card key={member.role} className="bg-card/50 border-white/5 hover:border-gold/20 transition-all duration-300 group">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-2xl mb-4 group-hover:bg-gold/15 transition-colors">
                  {member.icon}
                </div>
                <h3 className="font-bold text-warm-white text-sm">{member.role}</h3>
                <div className="text-gold text-xs font-medium mt-1 mb-3">{member.person}</div>
                <p className="text-white/40 text-xs leading-relaxed">{member.responsibility}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
