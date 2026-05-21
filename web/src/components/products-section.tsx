import Image from "next/image";
import { CircleHelp, PackageCheck, ShieldCheck, Utensils } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BUYER, PRODUCTS, REFERENCE_PRODUCT } from "@/lib/data";
import { cn } from "@/lib/utils";

const colorMap = {
  fire: "border-primary/25 bg-primary/10 text-primary",
  gold: "border-gold/25 bg-gold/10 text-gold",
  steam: "border-steam/25 bg-steam/10 text-steam",
  sage: "border-sage/25 bg-sage/10 text-sage",
};

export function ProductsSection() {
  const launchProduct = REFERENCE_PRODUCT;

  return (
    <section id="buyer" className="relative py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div className="flex flex-col gap-4">
            <SectionKicker number="01" label="Худалдан авагчийн харах өнцөг" />
            <h2 className="font-heading text-4xl font-bold tracking-normal text-warm-white sm:text-5xl">
              {BUYER.headline}
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-white/65">{BUYER.subheadline}</p>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-white/10">
            <Image
              src="/images/product-boxes.png"
              alt="HOT-BOX packaging and ramen topping kit"
              fill
              sizes="(min-width: 1024px) 54vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-white/10 bg-background/75 p-4 backdrop-blur">
              <p className="text-sm font-semibold text-warm-white">Туршилтын төлөв байдал</p>
              <p className="mt-1 text-sm leading-6 text-white/60">
                Эхний ээлжийн хуурай хачрын туршилт УБ хотын сонгогдсон дэлгүүрүүдээр худалдаалагдах ба хөргүүртэй багц нь лабораторийн баталгаажуулалт болон хүйтэн хэлхээ шаардана.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          {BUYER.steps.map((step, index) => (
            <Card key={step.title} className="border-white/10 bg-card/70">
              <CardHeader>
                <Badge variant="outline" className="w-fit border-primary/25 bg-primary/10 text-primary">
                  Алхам {index + 1}
                </Badge>
                <CardTitle>{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">{step.detail}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Card className="border-primary/20 bg-card/75">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PackageCheck aria-hidden="true" />
                Нээлтийн хайрцагт юу багтсан бэ
              </CardTitle>
              <CardDescription>{launchProduct.shortDescription}</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
              <div className="grid gap-3 sm:grid-cols-3">
                {launchProduct.contents.map((content) => (
                  <div key={content} className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
                    <p className="text-sm leading-6 text-white/70">{content}</p>
                  </div>
                ))}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <InfoBlock label="Жижиглэнгийн үнэ" value={launchProduct.price} detail="Багцын хэлэлцээрийн өмнөх нэмэлт үнэ." />
                <InfoBlock label="Шилдэг хослолууд" value={launchProduct.pairings.join(", ")} detail="Эхлээд танил раментай хамт хэрэглэх; туршилтын үед амтыг энгийн байлгах." />
              </div>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-card/75">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Utensils aria-hidden="true" />
                Худалдан авагчийн үнэ цэнэ
              </CardTitle>
              <CardDescription>
                Бүтээгдэхүүн нь гоймонгийн тавиур дээрээс нэг харахад л ойлгомжтой байх ёстой.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              {BUYER.valuePoints.map((point) => (
                <div key={point.label} className="grid gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm text-muted-foreground">{point.label}</span>
                    <span className="text-sm font-semibold text-gold">{point.value}</span>
                  </div>
                  <p className="text-sm leading-6 text-white/55">{point.detail}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="border-steam/20 bg-card/75">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck aria-hidden="true" />
                Шинэлэг байдал, хадгалалт, харшил үүсгэгч
              </CardTitle>
              <CardDescription>
                Баталгаажуулалт дуустал аюулгүй байдлын анхааруулга тод бөгөөд болгоомжтой байх ёстой.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-5">
              <div className="flex flex-col gap-3">
                {BUYER.safetyNotes.map((note) => (
                  <p key={note} className="rounded-lg border border-white/10 bg-white/[0.03] p-3 text-sm leading-6 text-white/65">
                    {note}
                  </p>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {BUYER.allergens.map((allergen) => (
                  <Badge key={allergen} variant="outline" className="border-steam/25 bg-steam/10 text-steam">
                    {allergen}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-card/75">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CircleHelp aria-hidden="true" />
                Худалдан авагчдын асуултууд
              </CardTitle>
              <CardDescription>
                Эдгээр нь олон нийтийн хуудсанд өмөөрөлгүйгээр хариулах ёстой түгээмэл эргэлзээнүүд юм.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              {BUYER.faq.map((item) => (
                <div key={item.question} className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-sm font-semibold text-warm-white">{item.question}</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.answer}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          {PRODUCTS.map((product) => (
            <Card key={product.name} className={cn("border bg-card/70", colorMap[product.color as keyof typeof colorMap])}>
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="outline" className="h-auto min-h-5 max-w-full justify-start whitespace-normal border-current bg-background/35 text-left text-current">
                    {product.role}
                  </Badge>
                  <span className="max-w-full text-xs font-medium uppercase tracking-wide text-white/60">{product.launchStatus}</span>
                </div>
                <CardTitle>{product.name}</CardTitle>
                <CardDescription>{product.shortDescription}</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-3">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <InfoPill label="Өртөг" value={product.cogs} />
                  <InfoPill label="Жижиглэн үнэ" value={product.price} />
                </div>
                <p className="text-xs leading-5 text-white/55">{product.riskNotes[0]}</p>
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

function InfoBlock({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
      <p className="text-xs uppercase tracking-wide text-white/60">{label}</p>
      <p className="mt-2 text-lg font-semibold text-warm-white">{value}</p>
      <p className="mt-2 text-sm leading-6 text-white/60">{detail}</p>
    </div>
  );
}

function InfoPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-white/10 bg-background/40 p-3">
      <p className="text-xs text-white/60">{label}</p>
      <p className="mt-1 font-semibold text-warm-white">{value}</p>
    </div>
  );
}
