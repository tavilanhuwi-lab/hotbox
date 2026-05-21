import { Flag, Target } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LAUNCH_STAGES, PILOT_GATES } from "@/lib/data";

export function TimelineSection() {
  return (
    <section id="launch" className="relative border-y border-white/10 bg-white/[0.02] py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div className="flex flex-col gap-4">
            <SectionKicker number="04" label="Нээлтийн стратеги" />
            <h2 className="font-heading text-4xl font-bold tracking-normal text-warm-white sm:text-5xl">
              Мэдрэмжээр биш, шалгуураар нээлт хийх.
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-white/65">
              Бүтээгдэхүүн хийж, бичлэг оруулж шууд өсөх нь зөв зам биш. Эхлээд нотолгоо, зөвшөөрөл, хувийн үйлдвэрлэл, жижиглэнгийн туршилт, дараа нь хяналттай өргөжилт байх ёстой.
            </p>
          </div>

          <Card className="border-primary/20 bg-card/75">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target aria-hidden="true" />
                Туршилтыг давах шалгуур
              </CardTitle>
              <CardDescription>
                Туршилт эдгээр нөхцлийг хангах хүртэл бүү өргөжүүл.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              {PILOT_GATES.map((gate) => (
                <div key={gate.metric} className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-warm-white">{gate.metric}</p>
                    <Badge variant="outline" className="border-gold/25 bg-gold/10 text-gold">
                      {gate.target}
                    </Badge>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-white/55">{gate.why}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-5">
          {LAUNCH_STAGES.map((stage, index) => (
            <Card key={stage.stage} className="border-white/10 bg-card/75">
              <CardContent className="grid gap-6 p-5 lg:grid-cols-[12rem_1fr_18rem] lg:items-start">
                <div className="flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-sm font-bold text-primary">
                    {String(index).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-semibold text-warm-white">{stage.stage}</p>
                    <p className="mt-1 text-sm text-gold">{stage.timing}</p>
                  </div>
                </div>

                <div className="grid gap-3">
                  <p className="text-sm leading-6 text-white/65">{stage.objective}</p>
                  <div className="flex flex-wrap gap-2">
                    {stage.actions.map((action) => (
                      <Badge key={action} variant="outline" className="border-white/15 bg-white/[0.03] text-white/55">
                        {action}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="rounded-lg border border-steam/20 bg-steam/10 p-4">
                  <p className="flex items-center gap-2 text-sm font-semibold text-steam">
                    <Flag aria-hidden="true" />
                    Давах шалгуур
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/60">{stage.passGate}</p>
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
