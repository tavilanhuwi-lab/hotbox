import Image from "next/image";
import { AlertTriangle, ClipboardList, Snowflake, UsersRound } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  PRODUCTION_CAPACITY,
  REQUIREMENT_GROUPS,
  SUPPLIER_NEEDS,
  TEAM,
  WORKFLOW,
} from "@/lib/data";

const statusLabel = {
  "not-started": "Эхлээгүй",
  "in-progress": "Хийгдэж байна",
  blocked: "Саатсан",
  ready: "Бэлэн",
};

const statusClass = {
  "not-started": "border-white/15 bg-white/[0.03] text-white/55",
  "in-progress": "border-gold/25 bg-gold/10 text-gold",
  blocked: "border-primary/30 bg-primary/10 text-primary",
  ready: "border-sage/30 bg-sage/10 text-sage",
};

export function BuilderSection() {
  return (
    <section id="builder" className="relative border-y border-white/10 bg-white/[0.02] py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <div className="flex flex-col gap-4">
            <SectionKicker number="02" label="Бүтээгчийн харах өнцөг" />
            <h2 className="font-heading text-4xl font-bold tracking-normal text-warm-white sm:text-5xl">
              2-3 хүний бүрэлдэхүүнтэй хүнсний гарааны бизнесийн нээлтийн удирдлагын өрөө.
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-white/65">
              Энэ бол юу ч борлуулахаас өмнө үүсгэн байгуулагчдын багийн ашигладаг хэсэг: шаардлага, хариуцагч, үйлдвэрлэлийн шалгуур, нийлүүлэгчийн бэлэн байдал болон хүйтэн хэлхээний баталгаа.
            </p>
          </div>

          <Card className="border-primary/25 bg-card/80">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle aria-hidden="true" />
                Одоогийн нээлтийн дүгнэлт
              </CardTitle>
              <CardDescription>
                Зах зээлийн таамаглал турших хэмжээнд хангалттай хүчтэй байна. Харин хөргүүртэй Сонгодог багц нь эдгээр саад бэрхшээл арилах хүртэл жижиглэн худалдаанд гарахад бэлэн биш байна.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-3">
              <StatusMetric label="Зөвшөөрлийн зам" value="6-13 долоо хоног" detail="Байгууллага, гал тогоо, хүнсний баримт бичиг, лабораторийн шинжилгээ, шошго." />
              <StatusMetric label="Хадгалах хугацаа" value="Зөвхөн зорилт" detail="Лабораториор батлагдах хүртэл 14 хоног гэж олон нийтэд зарлах боломжгүй." />
              <StatusMetric label="Жижиглэнгийн туршилт" value="3-5 дэлгүүр" detail="Дэлгүүрүүдийг өгөгдөл цуглуулахад ашиглах бөгөөд өсөлтийн нотолгоо болгохгүй." />
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {REQUIREMENT_GROUPS.map((group) => (
            <Card key={group.title} className="border-white/10 bg-card/75">
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <CardTitle>{group.title}</CardTitle>
                    <CardDescription>Хариуцагч: {group.owner}</CardDescription>
                  </div>
                  <Badge variant="outline" className={statusClass[group.status]}>
                    {statusLabel[group.status as keyof typeof statusLabel]}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-3">
                  {group.items.map((item) => (
                    <div key={item} className="grid grid-cols-[1rem_1fr] gap-3 text-sm leading-6 text-white/65">
                      <span className="mt-2 size-1.5 rounded-full bg-primary" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <VisualPanel
            src="/images/builder-production.png"
            alt="Small production workflow for HOT-BOX topping boxes"
            label="Үйлдвэрлэлийн явц"
            detail="Бэлтгэл, хуваарилалт, битүүмжлэл, шошгоны хяналт, болон хүйтэн хадгалалт зэрэг нь нэг давтагдах систем болж харагдах ёстой."
          />
          <VisualPanel
            src="/images/retail-cold-chain.png"
            alt="Refrigerated HOT-BOX placement next to convenience-store ramen"
            label="Жижиглэнгийн хүйтэн хэлхээ"
            detail="Бүтээгдэхүүн нь хөргүүртэй байршил, тавиурын шошго, болон температурын хяналтыг шийдсэн тохиолдолд л гоймонгийн хажууд байх ёстой."
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Card className="border-steam/20 bg-card/75">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Snowflake aria-hidden="true" />
                Үйлдвэрлэл болон хүйтэн хэлхээ
              </CardTitle>
              <CardDescription>
                Эдгээр хяналтууд нь сайн хүнсний санааг дэлгүүрт аюулгүй бүтээгдэхүүн болгодог.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              {WORKFLOW.map((step) => (
                <div key={step.title} className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-warm-white">{step.title}</p>
                    <span className="text-sm text-steam">{step.duration}</span>
                  </div>
                  <div className="mt-3 flex flex-col gap-2">
                    {step.actions.map((action) => (
                      <p key={action} className="text-sm leading-6 text-white/55">{action}</p>
                    ))}
                  </div>
                </div>
              ))}
              <div className="rounded-lg border border-primary/25 bg-primary/10 p-4">
                <p className="text-sm font-semibold text-primary">Хүйтэн хэлхээний дүрэм</p>
                <p className="mt-2 text-sm leading-6 text-white/65">
                  2 цагийн дотор 5C-ээс доош хөргөж, 0-4C хэмд хадгалж, хүргэлтийн үед очих температурыг 5C эсвэл түүнээс доош байлгах.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-card/75">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ClipboardList aria-hidden="true" />
                Ханган нийлүүлэгчийн бэлэн байдал
              </CardTitle>
              <CardDescription>
                Туршилтын тоо хэмжээ бага ч ханган нийлүүлэгчийн сахилга бат эхний өдрөөсөө л бодитой байх ёстой.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {SUPPLIER_NEEDS.map((need) => (
                  <div key={need.item} className="grid gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-4 sm:grid-cols-[8rem_7rem_1fr]">
                    <div>
                      <p className="text-sm font-semibold text-warm-white">{need.item}</p>
                      <p className="mt-1 text-xs text-white/60">{need.sourceType}</p>
                    </div>
                    <p className="text-sm font-medium text-gold">{need.pilotWeeklyQty}</p>
                    <p className="text-sm leading-6 text-white/55">{need.action}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="border-white/10 bg-card/75">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UsersRound aria-hidden="true" />
                Багийн хариуцлага
              </CardTitle>
              <CardDescription>
                Жижиг баг туршилт хийж чадна. Гэхдээ сүлжээ дэлгүүрийн үйлдвэр шиг дүр эсгэж чадахгүй.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              {TEAM.map((member) => (
                <div key={member.role} className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-warm-white">{member.role}</p>
                    <span className="text-sm text-gold">{member.person}</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-white/55">{member.responsibility}</p>
                  <p className="mt-3 text-xs leading-5 text-steam">Дараагийн хүлээлгэж өгөх зүйл: {member.immediateDeliverable}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-gold/20 bg-card/75">
            <CardHeader>
              <CardTitle>Багийн хэмжээнээс хамаарсан хүчин чадал</CardTitle>
              <CardDescription>
                Үүнийг ашиглан танилцуулгад очихоос өмнө бодит бус дэлгүүрийн тооны амлалтыг хаана уу.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              {PRODUCTION_CAPACITY.map((capacity) => (
                <div key={capacity.teamSize} className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-warm-white">{capacity.teamSize} хүний баг</p>
                    <p className="text-sm font-semibold text-gold">
                      {capacity.dailyLow}-{capacity.dailyHigh} хайрцаг/өдөр
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-white/55">{capacity.note}</p>
                  <p className="mt-2 text-xs text-white/60">
                    Сар бүрийн хязгаар: {capacity.monthlyLow.toLocaleString("en-US")}-{capacity.monthlyHigh.toLocaleString("en-US")} хайрцаг
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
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

function StatusMetric({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
      <p className="text-xs uppercase tracking-wide text-white/60">{label}</p>
      <p className="mt-2 text-xl font-bold text-warm-white">{value}</p>
      <p className="mt-2 text-sm leading-6 text-white/55">{detail}</p>
    </div>
  );
}

function VisualPanel({
  src,
  alt,
  label,
  detail,
}: {
  src: string;
  alt: string;
  label: string;
  detail: string;
}) {
  return (
    <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-white/10 bg-card">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/15 to-transparent" />
      <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-white/10 bg-background/70 p-4 backdrop-blur">
        <p className="text-sm font-semibold text-warm-white">{label}</p>
        <p className="mt-1 text-sm leading-6 text-white/60">{detail}</p>
      </div>
    </div>
  );
}
