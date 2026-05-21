import { Globe, Store, ShoppingBag } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function GlobalMarketSection() {
  const markets = [
    {
      title: "Конвиниенс дэлгүүрийн загвар",
      region: "Япон (7-Eleven, Lawson)",
      description: "Бэлэн гоймонд зориулсан вакуум савлагаатай гахайн мах (Chashu), урьдчилан арилгаж цуунд дарсан зөөлөн чанасан өндөг (Ajitama)-ийг хөргөгчний тасагт тусгайлан зардаг. Энэ нь бидний 3-р үе шатны 'Сонгодог багц'-тай ижил загвар юм.",
      icon: <Store aria-hidden="true" />,
    },
    {
      title: "Ramen Station буюу Гоймонгийн цэг",
      region: "Өмнөд Солонгос (GS25, CU)",
      description: "Бэлэн гоймон бэлтгэх халуун усны хэсгийн хажууд бяслаг, түүхий өндөг, вакуум савлагаатай жижиг зайдас, кимчи зэргийг тусгайлан байрлуулж, худалдан авагч өөрөө орцоо хольж идэх соёлыг бий болгосон.",
      icon: <Store aria-hidden="true" />,
    },
    {
      title: "Шууд хэрэглэгчид хүрэх загвар",
      region: "АНУ (The Ramen Bae)",
      description: "Дээд зэргийн чанартай, хатаасан далайн гаралтай болон ногооны холимог хачируудыг савлагаатайгаар борлуулдаг. TikTok дээр маш өндөр хандалт авч, хуурай хачирны зах зээлийг тэргүүлж байна.",
      icon: <ShoppingBag aria-hidden="true" />,
    },
    {
      title: "Нэмэлт борлуулалтын загвар",
      region: "АНУ (Immi Eats)",
      description: "Эрүүл мэндийн чиглэлийн бэлэн гоймонтойгоо хослуулан өндөр ашигтай 'Гоймонгийн хачирны багц'-ийг нэмэлтээр зардаг. Энэ нь бидний 1-р үе шатны 'Хуурай хачир'-ын загвартай нийцнэ.",
      icon: <ShoppingBag aria-hidden="true" />,
    },
  ];

  return (
    <section id="global-market" className="relative py-24 bg-card/30">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6">
        <div className="flex flex-col gap-4">
          <SectionKicker number="08" label="Олон Улсын Зах Зээл" />
          <h2 className="font-heading text-4xl font-bold tracking-normal text-warm-white sm:text-5xl">
            Дэлхийн зах зээл дэх лавлах загварууд
          </h2>
          <p className="max-w-2xl text-lg leading-8 text-white/65">
            Эдгээр жишээ нь боломжийн чиглэлийг харуулна. Гэхдээ Улаанбаатарын дэлгүүрийн нөхцөл, хэрэглэгчийн нэмэлт худалдан авалт, бодит COGS, буцаалтын хувь тусдаа баталгаажих ёстой.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {markets.map((market, idx) => (
            <Card key={idx} className="border-white/10 bg-card/75 hover:bg-card/90 transition-colors">
              <CardHeader>
                <span className="flex size-10 items-center justify-center rounded-lg border border-gold/25 bg-gold/10 text-gold mb-2">
                  {market.icon}
                </span>
                <CardTitle className="text-xl">{market.title}</CardTitle>
                <CardDescription className="text-steam font-medium">{market.region}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-white/70">{market.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-gold/20 bg-gold/5 p-6 md:p-8">
          <h3 className="text-xl font-bold text-warm-white mb-2 flex items-center gap-2">
            <Globe className="text-gold size-6" />
            HOT-BOX төсөлд авах сургамж:
          </h3>
          <p className="text-white/80 leading-relaxed">
            Бидний <strong className="text-white">1-р үе шат (shelf-stable Өдөөгч багц)</strong> нь хөргүүргүй dry-kit загвартай ойр. <strong className="text-white">Сонгодог хөргүүртэй багц</strong> нь зөвхөн хадгалах хугацаа, хүйтэн хэлхээ, өртөг, retailer terms батлагдсаны дараах R&D чиглэл хэвээр байна.
          </p>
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
