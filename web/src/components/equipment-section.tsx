import { Wrench } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const MUST_HAVE_EQUIPMENT = [
  { item: "Вакуум савлагч (Chamber vacuum sealer)", spec: "HVC-260T эсвэл төстэй, өргөн ≥25см", cost: "3,000,000 - 4,500,000₮", source: "Импорт (Alibaba/Taobao) эсвэл УБ хотын рестораны тоног төхөөрөмж" },
  { item: "Үйлдвэрлэлийн хөргөгч", spec: "400Л+, босоо, 0-4°C", cost: "2,000,000 - 3,500,000₮", source: "УБ хотын цахилгаан барааны дэлгүүр эсвэл хуучин тоног төхөөрөмж" },
  { item: "Том чанах сав", spec: "20Л+ зэвэрдэггүй ган", cost: "80,000 - 150,000₮", source: "Орон нутгийн гал тогооны хэрэгслийн зах" },
  { item: "Термометр", spec: "Дижитал, шууд заадаг, хүнсний зориулалттай", cost: "30,000 - 50,000₮", source: "Онлайн эсвэл гал тогооны хэрэгслийн дэлгүүр" },
  { item: "Цаг хэмжигч", spec: "Дижитал гал тогооны цаг", cost: "10,000₮", source: "Хаанаас ч авах боломжтой" },
  { item: "Гал тогооны жин", spec: "Дижитал, 5кг хүртэлх 0.1г нарийвчлалтай", cost: "30,000 - 60,000₮", source: "Онлайн" },
];

const IMPORTANT_EQUIPMENT = [
  { item: "Sous vide төхөөрөмж", spec: "Жнь: Anova, 1000W+", cost: "200,000 - 500,000₮", note: "Заавал биш ч чашүг жигд болгоход тусална" },
  { item: "Гаанах мод (өнгөөр ялгасан)", spec: "HDPE, дор хаяж 2 (мах + ногоо)", cost: "40,000 - 80,000₮", note: "Хүнсний аюулгүй байдал: тусдаа мод ашиглах" },
  { item: "Хурц хутга", spec: "20см+", cost: "50,000 - 150,000₮", note: "Чашүг жигд зүсэхэд зориулагдсан" },
  { item: "Хадгалах савнууд", spec: "Хүнсний зориулалттай, агааргүй, янз бүрийн хэмжээтэй", cost: "50,000 - 100,000₮", note: "Амтлагч, бэлтгэсэн орц хадгалахад" },
  { item: "Мөстэй усны сав", spec: "Том сав + мөс", cost: "20,000₮", note: "Өндгийг хурдан хөргөхөд зориулагдсан" },
  { item: "Гал тогооны утас", spec: "Хүнсний зориулалттай хөвөн утас", cost: "5,000₮", note: "Чашүг орооход зориулагдсан" },
  { item: "Хүргэлтийн хөргүүртэй цүнх", spec: "Тусгаарлагчтай, ~30 хайрцаг багтах", cost: "50,000 - 100,000₮", note: "Тээвэрлэлтийн явцад хүйтэн хэлхээг хадгалах" },
];

const SCALE_EQUIPMENT = [
  { item: "Хоёр дахь вакуум савлагч", cost: "3,000,000₮+", note: "Үйлдвэрлэл өдөрт 100 ширхэгээс давах үед" },
  { item: "Хурдан хөргөгч (Blast chiller)", cost: "5,000,000₮+", note: "Хурдан хөргөх, хүнсний аюулгүй байдалд маш сайн" },
  { item: "Шошго хэвлэгч", cost: "500,000 - 1,000,000₮", note: "Огноо/дуусах хугацаа хэвлэх" },
  { item: "Зэвэрдэггүй ган бэлтгэлийн ширээ", cost: "300,000 - 600,000₮", note: "Зөв зохистой ажлын гадаргуу" },
];

export function EquipmentSection() {
  return (
    <section id="equipment" className="relative border-y border-white/10 bg-white/[0.02] py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6">
        <div className="flex flex-col gap-4">
          <SectionKicker number="05" label="Үйл ажиллагаа" />
          <h2 className="font-heading text-4xl font-bold tracking-normal text-warm-white sm:text-5xl">
            Тоног төхөөрөмжийн жагсаалт
          </h2>
          <p className="max-w-2xl text-lg leading-8 text-white/65">
            Туршилт эхлэхээс өмнө шаардагдах үндсэн тоног төхөөрөмжүүд. Эдгээр нь Улаанбаатар хотын зах зээлийн ойролцоо үнэ бөгөөд худалдан авахаас өмнө бодит үнийг судлах шаардлагатай.
          </p>
        </div>

        <div className="grid gap-6">
          <Card className="border-primary/20 bg-card/75">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-primary">
                <Wrench aria-hidden="true" />
                Зайлшгүй шаардлагатай (Туршилтын өмнө)
              </CardTitle>
              <CardDescription>
                Туршилтыг эхлүүлэхийн тулд заавал байх ёстой зүйлс.
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <table className="min-w-[720px] overflow-hidden rounded-lg border border-white/10 text-left text-sm">
                <thead className="bg-white/[0.04] text-xs font-medium uppercase tracking-wide text-white/60">
                  <tr>
                    <th scope="col" className="p-3">Төхөөрөмж</th>
                    <th scope="col" className="p-3">Үзүүлэлт</th>
                    <th scope="col" className="p-3">Үнэ (₮)</th>
                    <th scope="col" className="p-3">Хаанаас авах</th>
                  </tr>
                </thead>
                <tbody>
                  {MUST_HAVE_EQUIPMENT.map((eq) => (
                    <tr key={eq.item} className="border-t border-white/10 align-top">
                      <th scope="row" className="p-3 font-semibold text-warm-white">{eq.item}</th>
                      <td className="p-3 text-white/65">{eq.spec}</td>
                      <td className="p-3 font-medium text-gold">{eq.cost}</td>
                      <td className="p-3 text-white/55">{eq.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="border-gold/20 bg-card/75">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gold">
                  Чухал (Эхний сард)
                </CardTitle>
              </CardHeader>
              <CardContent className="overflow-x-auto">
                <table className="min-w-[500px] overflow-hidden rounded-lg border border-white/10 text-left text-sm">
                  <thead className="bg-white/[0.04] text-xs font-medium uppercase tracking-wide text-white/60">
                    <tr>
                      <th scope="col" className="p-3">Төхөөрөмж</th>
                      <th scope="col" className="p-3">Үнэ (₮)</th>
                      <th scope="col" className="p-3">Тэмдэглэл</th>
                    </tr>
                  </thead>
                  <tbody>
                    {IMPORTANT_EQUIPMENT.map((eq) => (
                      <tr key={eq.item} className="border-t border-white/10 align-top">
                        <th scope="row" className="p-3 font-semibold text-warm-white">{eq.item}</th>
                        <td className="p-3 font-medium text-gold">{eq.cost}</td>
                        <td className="p-3 text-xs text-white/55">{eq.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>

            <Card className="border-steam/20 bg-card/75">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-steam">
                  Хэрэгтэй (Өсөлтийн үед)
                </CardTitle>
              </CardHeader>
              <CardContent className="overflow-x-auto">
                <table className="min-w-[400px] overflow-hidden rounded-lg border border-white/10 text-left text-sm">
                  <thead className="bg-white/[0.04] text-xs font-medium uppercase tracking-wide text-white/60">
                    <tr>
                      <th scope="col" className="p-3">Төхөөрөмж</th>
                      <th scope="col" className="p-3">Үнэ (₮)</th>
                      <th scope="col" className="p-3">Тэмдэглэл</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SCALE_EQUIPMENT.map((eq) => (
                      <tr key={eq.item} className="border-t border-white/10 align-top">
                        <th scope="row" className="p-3 font-semibold text-warm-white">{eq.item}</th>
                        <td className="p-3 font-medium text-gold">{eq.cost}</td>
                        <td className="p-3 text-xs text-white/55">{eq.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>

          <Card className="border-primary/10 bg-card/50">
            <CardHeader>
              <CardTitle>Вакуум савлагч — Дэлгэрэнгүй</CardTitle>
              <CardDescription>Энэ бол таны хамгийн чухал тоног төхөөрөмж юм. Хямдыг сонгож болохгүй.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2 text-sm leading-6 text-white/65">
              <div>
                <p className="font-semibold text-warm-white mb-2">Яагаад Chamber буюу тасалгаат савлагч гэж?</p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Шингэн зүйлийг савлаж чадна (өндөг/чашү дээрх амтлагчийн үлдэгдэл лацыг эвдэхгүй).</li>
                  <li>Илүү хүчтэй вакуум = илүү урт хадгалах хугацаа.</li>
                  <li>Илүү хурдан савлах хугацаа = үйлдвэрлэлийн өндөр хүчин чадал.</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-warm-white mb-2">Анхаарах гол үзүүлэлтүүд:</p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Тасалгааны өргөн: ≥25см (өндөгний тал хэсэг чөлөөтэй багтана).</li>
                  <li>Шахуурга: Тосон шахуурга илүү дээр (хуурай шахуургаас хүчтэй).</li>
                  <li>Лацдах хэсэг: Давхар лацтай байвал сайн.</li>
                  <li>Циклийн хугацаа: &lt;30 секунд.</li>
                </ul>
              </div>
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
