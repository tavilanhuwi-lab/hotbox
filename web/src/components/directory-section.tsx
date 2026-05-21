import { ExternalLink, SearchCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RESEARCH_GAPS, SOURCE_NOTES } from "@/lib/data";

const riskClass = {
  critical: "border-primary/30 bg-primary/10 text-primary",
  high: "border-gold/25 bg-gold/10 text-gold",
  medium: "border-steam/25 bg-steam/10 text-steam",
};

export function DirectorySection() {
  return (
    <section id="missing" className="relative border-t border-white/10 bg-white/[0.02] py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div className="flex flex-col gap-4">
            <SectionKicker number="09" label="Дутуу байгаа нотолгоо" />
            <h2 className="font-heading text-4xl font-bold tracking-normal text-warm-white sm:text-5xl">
              Нээлтийн өмнө юу дутуу байна вэ.
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-white/65">
              Төсөлд хэрэгтэй төлөвлөгөө, зааврууд аль хэдийн бий. Гэхдээ бодит нотолгоо, бичгээр хийсэн гэрээ хэлцэл болон үйлдвэрлэлийн бодит мэдээлэл хэрэгтэй хэвээр байна.
            </p>
          </div>

          <Card className="border-primary/20 bg-card/75">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <SearchCheck aria-hidden="true" />
                Шийдвэр гаргах дүрэм
              </CardTitle>
              <CardDescription>
                Вэбсайтыг амлалт үүсгэгч болгон бүү ашигла. Дараа нь юуг батлах ёстойг шалгах жагсаалт болгон ашигла.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-7 text-white/65">
                Хэрэв ямар нэгэн мэдэгдэл хүнсний аюулгүй байдал, жижиглэн худалдааны зөвшөөрөл эсвэл бэлэн мөнгөнд нөлөөлөх бол түүнд эх сурвалж, огноо, итгэлийн түвшин, эзэмшигч болон дараагийн алхам хэрэгтэй. Бусад бүх зүйлийг таамаглал гэж тэмдэглэх болно.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {RESEARCH_GAPS.map((gap) => (
            <Card key={gap.title} className="border-white/10 bg-card/75">
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <CardTitle>{gap.title}</CardTitle>
                  <Badge variant="outline" className={riskClass[gap.risk as keyof typeof riskClass]}>
                    {gap.risk}
                  </Badge>
                </div>
                <CardDescription>{gap.missing}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-white/65">{gap.nextAction}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="border-white/10 bg-card/75">
          <CardHeader>
            <CardTitle>Одоогийн стратегид ашигласан гадны нотолгоо</CardTitle>
            <CardDescription>
              Эдгээр эх сурвалжууд нь зах зээлийн логик болон дүрэм журмын анхааруулгыг дэмжиж байгаа ч бодит баталгаажуулалтыг орлохгүй.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2">
            {SOURCE_NOTES.map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-steam/25 hover:bg-steam/10"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="font-semibold text-warm-white">{source.label}</p>
                  <ExternalLink aria-hidden="true" />
                </div>
                <p className="mt-2 text-sm leading-6 text-white/55">{source.detail}</p>
              </a>
            ))}
          </CardContent>
        </Card>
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
