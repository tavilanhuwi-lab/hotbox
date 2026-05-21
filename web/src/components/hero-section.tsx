import Image from "next/image";
import { ArrowRight, ClipboardCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { BRAND, FINANCIALS, MARKET_PROOF, REFERENCE_PRODUCT } from "@/lib/data";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section id="overview" className="relative min-h-[92vh] overflow-hidden pt-16">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-ramen.png"
          alt="A hot bowl of ramen prepared as the HOT-BOX use case"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-background/50" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(92vh-4rem)] max-w-7xl flex-col justify-center gap-10 px-4 py-12 sm:px-6 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-16">
        <div className="flex max-w-3xl flex-col gap-8">
          <div className="flex flex-col gap-4">
            <Badge variant="outline" className="w-fit border-primary/30 bg-primary/10 text-primary">
              {BRAND.status}
            </Badge>
            <div className="flex flex-col gap-3">
              <h1 className="font-heading text-5xl font-bold leading-[1.02] tracking-normal text-warm-white sm:text-6xl lg:text-7xl">
                {BRAND.name}
              </h1>
              <p className="font-heading text-2xl font-semibold text-gold sm:text-3xl">
                {BRAND.tagline}
              </p>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-white/70">
              {BRAND.description}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <HeroMetric label="Зорилтот хоол" value={FINANCIALS.unitEconomics.consumerMeal} detail={`рамен + ${REFERENCE_PRODUCT.name}`} />
            <HeroMetric label="Ашиг алдагдлын цэг" value={`${FINANCIALS.breakEven.unitsPerDay}/өдөр`} detail="эхний shelf-stable SKU дээр" />
            <HeroMetric label="Нээлтийн SKU" value={REFERENCE_PRODUCT.name} detail="хөргүүртэй багцууд R&D шатанд үлдэнэ" />
          </div>

          <div className="flex flex-wrap gap-3">
            <a href="#buyer" className={cn(buttonVariants({ size: "lg" }), "h-auto min-h-9 w-full whitespace-normal text-center sm:w-auto", "glow-fire")}>
              Худалдан авагчийн харах өнцөг
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </a>
            <a href="#builder" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-auto min-h-9 w-full whitespace-normal text-center sm:w-auto")}>
              Бүтээгчийн харах өнцөг
              <ClipboardCheck data-icon="inline-end" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <Card className="border-white/10 bg-card/80 backdrop-blur">
            <CardHeader>
              <CardTitle>Хоёр үзэгч, нэг нээлтийн файл</CardTitle>
              <CardDescription>
                Олон нийтэд зориулсан түүх нь бүтээгдэхүүнийг тайлбарлана. Бүтээгчийн түүх нь түүнийг борлуулахад бэлэн эсэхийг шийднэ.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              <PerspectiveRow label="Худалдан авагч" value="Энэ юу вэ, үүнийг хэрхэн ашиглах вэ, ямар үнэтэй вэ, дотор нь юу байгаа вэ, хэзээ бэлэн болох вэ." />
              <PerspectiveRow label="Бүтээгч" value="Нийцэл, лабораторийн баталгаажуулалт, үйлдвэрлэл, ханган нийлүүлэгчид, хүйтэн хэлхээ, туршилтын шат, мөн залруулсан санхүүгийн тооцоо." />
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-card/80 backdrop-blur">
            <CardHeader>
              <CardTitle>Зах зээлийн дохио</CardTitle>
              <CardDescription>
                Боломж бодитой, учир нь ийм зан төлөв аль хэдийн бий болсон. Нээлт нь нотолгооноос хамаарна.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              {MARKET_PROOF.map((proof) => (
                <div key={proof.label} className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-muted-foreground">{proof.label}</span>
                    <span className="text-sm font-semibold text-gold">{proof.value}</span>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-white/60">{proof.note}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function HeroMetric({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm">
      <p className="text-xs uppercase tracking-wide text-white/60">{label}</p>
      <p className="mt-2 text-2xl font-bold text-warm-white">{value}</p>
      <p className="mt-1 text-xs leading-5 text-white/60">{detail}</p>
    </div>
  );
}

function PerspectiveRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-3 sm:grid-cols-[6rem_1fr]">
      <span className="text-sm font-semibold text-primary">{label}</span>
      <span className="text-sm leading-6 text-white/65">{value}</span>
    </div>
  );
}
