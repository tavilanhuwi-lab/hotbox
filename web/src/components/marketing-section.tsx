import { Megaphone } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MARKETING_PHASES } from "@/lib/data";

export function MarketingSection() {
  return (
    <section id="marketing" className="relative py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6">
        <div className="flex flex-col gap-4">
          <SectionKicker number="07" label="Эрэлтийн хөдөлгүүр" />
          <h2 className="font-heading text-4xl font-bold tracking-normal text-warm-white sm:text-5xl">
            Контент нь хэрэглээний тохиолдлыг нотлох ёстой бөгөөд дараа нь дэлгүүрийн өгөгдлийг нотлох ёстой.
          </h2>
          <p className="max-w-2xl text-lg leading-8 text-white/65">
            Үүсгэн байгуулагчийн нийгмийн сүлжээ хэрэгтэй ч бодит жижиглэнгийн борлуулалтын санал нь борлуулалт, дахин захиалга, бага алдагдлаас үүдэлтэй.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {MARKETING_PHASES.map((phase) => (
            <Card key={phase.phase} className="border-white/10 bg-card/75">
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Megaphone aria-hidden="true" />
                      {phase.phase}
                    </CardTitle>
                    <CardDescription>{phase.timing}</CardDescription>
                  </div>
                  <Badge variant="outline" className="border-gold/25 bg-gold/10 text-gold">
                    {phase.metric}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="grid gap-4">
                <p className="text-sm leading-6 text-white/65">{phase.goal}</p>
                <div className="flex flex-wrap gap-2">
                  {phase.moves.map((move) => (
                    <Badge key={move} variant="outline" className="border-white/15 bg-white/[0.03] text-white/55">
                      {move}
                    </Badge>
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

function SectionKicker({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium uppercase tracking-widest text-primary">{number}</span>
      <span className="h-px w-20 bg-gradient-to-r from-primary/50 to-transparent" />
      <span className="text-sm uppercase tracking-widest text-white/55">{label}</span>
    </div>
  );
}
