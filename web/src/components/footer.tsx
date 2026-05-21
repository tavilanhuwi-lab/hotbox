import { Flame } from "lucide-react";

import { BRAND, FINANCIALS } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <Flame aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate font-heading text-sm font-bold tracking-wide text-warm-white">
                {BRAND.name}
              </p>
              <p className="text-xs text-white/60">{BRAND.pilotWindow}</p>
            </div>
          </div>

          <div className="grid gap-2 text-xs text-white/60 sm:text-right">
            <span>Үйл ажиллагааны алдагдалгүй цэг: {FINANCIALS.breakEven.unitsPerMonth.toLocaleString("en-US")} нэгж/сар</span>
            <span>Эхлэх зардлын хүрээ: {FINANCIALS.startupCost.low} - {FINANCIALS.startupCost.high}</span>
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
          <p className="text-xs leading-6 text-white/60">
            Нээлтийн дотоод ажлын талбар. Бүтээгдэхүүний мэдэгдэл, дэлгүүрийн хүртээмж, шошго, хадгалах хугацааны баталгааг баталгаажуулсны дараа л олон нийтэд зориулсан хувилбарыг ашиглах ёстой.
          </p>
        </div>
      </div>
    </footer>
  );
}
