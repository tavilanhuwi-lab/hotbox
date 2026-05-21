import type React from "react";
import Image from "next/image";
import { Calculator, Factory, Gauge, WalletCards } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { FINANCIALS, PRODUCTS, REVENUE_PHASES, SENSITIVITY, STARTUP_COSTS } from "@/lib/data";
import { formatPct } from "@/lib/format";

export function FinancialsSection() {
  const pilotPhase = REVENUE_PHASES[0];

  return (
    <section id="financials" className="relative py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <div className="flex flex-col gap-4">
            <SectionKicker number="03" label="Модель болон тооцоолол" />
            <h2 className="font-heading text-4xl font-bold tracking-normal text-warm-white sm:text-5xl">
              Залруулсан санхүүгийн модель.
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-white/65">
              Веб аппликейшн одоо үйл ажиллагааны хувьд алдагдалгүй ажиллах, хөрөнгө оруулалтаа нөхөх, хүчин чадлын боломж гэсэн 3 өөр асуултыг салгаж харуулж байна.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <MetricCard label="Үйл ажиллагааны алдагдалгүй цэг" value={`${FINANCIALS.breakEven.unitsPerMonth.toLocaleString("en-US")}/сар`} detail={`10% хорогдлын дараа ${FINANCIALS.breakEven.unitsPerDay}/өдөр`} />
            <MetricCard label="Хөрөнгө оруулалт нөхөх" value={FINANCIALS.payback.label} detail={`Хуримтлагдсан: ${FINANCIALS.payback.cumulativeAfterPlan}`} />
            <MetricCard label="Туршилтын нөөц" value={FINANCIALS.runway.label} detail="Туршилтын үеийн шаталтын эсрэг эргэлтийн хөрөнгийг ашиглах" />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <MetricCard label="Өдөөгч багцын өртөг" value={FINANCIALS.unitEconomics.productionCost} detail="орц + сав баглаа + хөдөлмөр/түгээлт" icon={<Calculator aria-hidden="true" />} />
          <MetricCard label="Бөөний үнэ" value={FINANCIALS.unitEconomics.wholesale} detail="Борлуулсан нэгжийн HOT-BOX-ийн орлого" icon={<WalletCards aria-hidden="true" />} />
          <MetricCard label="Ашиг" value={FINANCIALS.unitEconomics.contributionAfterSpoilage} detail="pilot буцаалт/хорогдлын дараа" icon={<Gauge aria-hidden="true" />} />
          <MetricCard label="Эхлэх зардал" value={`${FINANCIALS.startupCost.low} - ${FINANCIALS.startupCost.high}`} detail={FINANCIALS.startupCost.usd} icon={<Factory aria-hidden="true" />} />
        </div>

        <div className="relative aspect-[16/7] min-h-[260px] overflow-hidden rounded-lg border border-white/10 bg-card">
          <Image
            src="/images/finance-launch.png"
            alt="HOT-BOX founder workspace with samples, calculator, and launch financial planning"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/35 to-transparent" />
          <div className="absolute bottom-4 left-4 max-w-xl rounded-lg border border-white/10 bg-background/70 p-4 backdrop-blur">
            <p className="text-sm font-semibold text-warm-white">Бүтээгчийн тооцоолол нь бүтээгдэхүүний нэг хэсэг юм.</p>
            <p className="mt-1 text-sm leading-6 text-white/60">
              Нээлтийн төлөвлөгөө нь дээж, нийлүүлэгчийн зардал, хүчин чадал, хорогдол, нөхөх хугацааг хамт харуулах ёстой.
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Card className="border-white/10 bg-card/75">
            <CardHeader>
              <CardTitle>Бүтээгдэхүүний эдийн засаг</CardTitle>
              <CardDescription>
                Үйлдвэрлэгчийн ашиг бөөний үнийг ашигладаг. Жижиглэн худалдаачны ашиг жижиглэнгийн үнээс бөөний үнийг хассан дүнг ашигладаг.
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <table className="min-w-[720px] overflow-hidden rounded-lg border border-white/10 text-left text-sm">
                <thead className="bg-white/[0.04] text-xs font-medium uppercase tracking-wide text-white/60">
                  <tr>
                    <th scope="col" className="p-3">SKU</th>
                    <th scope="col" className="p-3">Өртөг</th>
                    <th scope="col" className="p-3">Бөөний үнэ</th>
                    <th scope="col" className="p-3">Жижиглэн үнэ</th>
                    <th scope="col" className="p-3">Үйлдвэрлэгч</th>
                    <th scope="col" className="p-3">Жижиглэн худалдаачин</th>
                  </tr>
                </thead>
                <tbody>
                  {PRODUCTS.map((product) => (
                    <tr key={product.name} className="border-t border-white/10 align-top">
                      <th scope="row" className="p-3 font-normal">
                        <span className="block font-semibold text-warm-white">{product.name}</span>
                        <span className="mt-1 block text-xs text-white/60">{product.role}</span>
                      </th>
                      <td className="p-3 text-white/65">{product.cogs}</td>
                      <td className="p-3 text-white/65">{product.wholesale}</td>
                      <td className="p-3 text-white/65">{product.price}</td>
                      <td className="p-3 font-semibold text-gold">{product.producerMargin}</td>
                      <td className="p-3 font-semibold text-steam">{product.retailerMargin}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-card/75">
            <CardHeader>
              <CardTitle>Томьёоны хэсэг</CardTitle>
              <CardDescription>
                Эдгээр томьёонууд нь танилцуулгад моделийг хэтрүүлэн үнэлэхээс сэргийлнэ.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              <FormulaCard
                label="Үйлдвэрлэх нэгж"
                formula="борлуулсан нэгж / (1 - хорогдлын хувь)"
                result={`${pilotPhase.soldUnits.toLocaleString("en-US")} нэгж борлуулахын тулд ${pilotPhase.formatted.productionUnits} нэгж бэлтгэх шаардлагатай.`}
              />
              <FormulaCard
                label="Хорогдлын дараах ашиг"
                formula="бөөний үнэ - өртөг / (1 - хорогдол)"
                result={`Өдөөгч багцын ашиг: ${FINANCIALS.unitEconomics.contributionAfterSpoilage}.`}
              />
              <FormulaCard
                label="Үйл ажиллагааны алдагдалгүй цэг"
                formula={FINANCIALS.breakEven.formula}
                result={`${FINANCIALS.breakEven.unitsPerMonth.toLocaleString("en-US")} нэгж/сар. Энэ нь shelf-stable Өдөөгч багцын одоогийн launch math.`}
              />
              <FormulaCard
                label="Хөрөнгө оруулалт нөхөх"
                formula="хуримтлагдсан үйл ажиллагааны цэвэр ашиг - эхлэх хөрөнгө оруулалт"
                result="Үйл ажиллагааны ашиг эерэг гарах нь эхлэх хөрөнгийг нөхсөн гэсэн үг биш юм."
              />
            </CardContent>
          </Card>
        </div>

        <Card className="border-white/10 bg-card/75">
          <CardHeader>
            <CardTitle>Хүчин чадлын хязгаартай орлогын үе шатууд</CardTitle>
            <CardDescription>
              Тухайн үе шат цаасан дээр ашигтай байж болох ч үйлдвэрлэл хангаж чадахгүй бол хаагдсан хэвээр байх болно.
            </CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="min-w-[980px] overflow-hidden rounded-lg border border-white/10 text-left text-sm">
              <thead className="bg-white/[0.04] text-xs font-medium uppercase tracking-wide text-white/60">
                <tr>
                  <th scope="col" className="p-3">Үе шат</th>
                  <th scope="col" className="p-3">Дэлгүүрүүд</th>
                  <th scope="col" className="p-3">Борлуулсан/сар</th>
                  <th scope="col" className="p-3">Үйлдвэрлэсэн</th>
                  <th scope="col" className="p-3">Орлого</th>
                  <th scope="col" className="p-3">Өртөг</th>
                  <th scope="col" className="p-3">Нийт ашиг</th>
                  <th scope="col" className="p-3">Тогтмол зардал</th>
                  <th scope="col" className="p-3">Цэвэр ашиг</th>
                  <th scope="col" className="p-3">Хүчин чадал</th>
                </tr>
              </thead>
              <tbody>
                {REVENUE_PHASES.map((phase) => (
                  <tr key={phase.name} className="border-t border-white/10 align-top">
                    <th scope="row" className="p-3 font-normal">
                      <span className="block font-semibold text-warm-white">{phase.name}</span>
                      <span className="mt-1 block text-xs text-white/60">{phase.phase}</span>
                    </th>
                    <td className="p-3 text-white/65">{phase.stores} x {phase.unitsPerStorePerDay}/өдөр</td>
                    <td className="p-3 text-white/65">{phase.soldUnits.toLocaleString("en-US")}</td>
                    <td className="p-3 text-white/65">{phase.formatted.productionUnits}</td>
                    <td className="p-3 text-white/65">{phase.formatted.grossRevenue}</td>
                    <td className="p-3 text-white/65">{phase.formatted.cogsAfterSpoilage}</td>
                    <td className="p-3 text-white/65">{phase.formatted.grossProfit}</td>
                    <td className="p-3 text-white/65">{phase.formatted.fixedCosts}</td>
                    <td className={phase.netProfit >= 0 ? "p-3 font-semibold text-sage" : "p-3 font-semibold text-primary"}>
                      {phase.formatted.netProfit}
                    </td>
                    <td className="p-3"><CapacityBadge phase={phase} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="border-gold/20 bg-card/75">
            <CardHeader>
              <CardTitle>Эхлэх хөрөнгө оруулалт</CardTitle>
              <CardDescription>
                Нийт нөөцийн тооцоо: {FINANCIALS.startupCost.low} - {FINANCIALS.startupCost.high}; дундаж {FINANCIALS.startupCost.midpoint}.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              {STARTUP_COSTS.map((cost) => (
                <div key={cost.category} className="grid gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-medium text-warm-white">{cost.category}</span>
                    <span className="text-sm text-white/55">{cost.low} - {cost.high}</span>
                  </div>
                  <Progress value={cost.pct} />
                  <p className="text-xs leading-5 text-white/60">{cost.note}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-card/75">
            <CardHeader>
              <CardTitle>Мэдрэмж: хорогдол ба борлуулалтын хурд</CardTitle>
              <CardDescription>
                Төрөл бүрийн хорогдол болон хурдны таамаглалаар алдагдалгүй ажиллахад шаардлагатай дэлгүүрийн тоо.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-3">
              {SENSITIVITY.map((cell) => (
                <div key={`${cell.spoilageRate}-${cell.unitsPerStorePerDay}`} className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <Badge variant="outline" className="border-primary/25 bg-primary/10 text-primary">
                      {formatPct(cell.spoilageRate, 0)} хорогдол
                    </Badge>
                    <span className="text-xs text-white/60">{cell.unitsPerStorePerDay}/дэлгүүр/өдөр</span>
                  </div>
                  <p className="mt-3 text-2xl font-bold text-warm-white">{cell.storesNeededForBreakeven} дэлгүүр</p>
                  <p className="mt-2 text-xs leading-5 text-white/60">
                    {cell.dailyUnitsNeeded} нэгж/өдөр шаардлагатай; ашиг {cell.contribution}.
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

function MetricCard({
  label,
  value,
  detail,
  icon,
}: {
  label: string;
  value: string;
  detail: string;
  icon?: React.ReactNode;
}) {
  return (
    <Card className="border-white/10 bg-card/75">
      <CardContent className="grid gap-3 p-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs uppercase tracking-wide text-white/60">{label}</p>
          {icon ? <span className="text-primary">{icon}</span> : null}
        </div>
        <p className="text-2xl font-bold text-warm-white">{value}</p>
        <p className="text-sm leading-6 text-white/60">{detail}</p>
      </CardContent>
    </Card>
  );
}

function FormulaCard({ label, formula, result }: { label: string; formula: string; result: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
      <p className="text-sm font-semibold text-warm-white">{label}</p>
      <code className="mt-2 block rounded-md bg-background/70 p-3 text-xs leading-5 text-gold">{formula}</code>
      <p className="mt-3 text-sm leading-6 text-white/55">{result}</p>
    </div>
  );
}

function CapacityBadge({ phase }: { phase: (typeof REVENUE_PHASES)[number] }) {
  if (phase.capacityStatus === "blocked") {
    return (
      <span className="text-primary">
        зөрүү {phase.capacityGap}/өдөр
      </span>
    );
  }

  if (phase.capacityStatus === "tight") {
    return <span className="text-gold">шахуу</span>;
  }

  return <span className="text-sage">боломжтой</span>;
}
