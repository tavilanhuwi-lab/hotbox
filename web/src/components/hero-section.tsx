import Image from "next/image";
import { BRAND, PRODUCTS, FINANCIALS, SHELF_LIFE_DAYS, READY_TIME_SECONDS } from "@/lib/data";

export function HeroSection() {
  const refProduct = PRODUCTS[0];

  return (
    <section id="overview" className="relative min-h-[90vh] flex items-center pt-16 overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-ramen.png"
          alt="HOT-BOX premium ramen upgrade"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/85 to-[#0A0A0A]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="max-w-2xl">
          {/* Status badge */}
          <div className="animate-fade-in-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium tracking-widest uppercase rounded-full bg-fire/10 text-fire border border-fire/20 mb-8">
              🔥 Concept → Pilot &bull; Summer 2026
            </span>
          </div>

          {/* Heading */}
          <h1 className="animate-fade-in-up animate-delay-100 font-[var(--font-heading)] text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05]">
            <span className="text-warm-white">HOT</span>
            <span className="text-fire">-</span>
            <span className="text-warm-white">BOX</span>
          </h1>

          <p className="animate-fade-in-up animate-delay-200 text-gradient-fire font-[var(--font-heading)] text-2xl sm:text-3xl font-medium tracking-wide mt-3">
            {BRAND.tagline}
          </p>

          {/* Description */}
          <p className="animate-fade-in-up animate-delay-300 text-white/60 text-lg leading-relaxed mt-6 max-w-lg">
            {BRAND.description}
          </p>

          {/* Key stats — all computed from config */}
          <div className="animate-fade-in-up animate-delay-400 flex flex-wrap gap-6 mt-10">
            <Stat value={refProduct.price} label="Retail Price" />
            <Stat value={refProduct.margin} label="Gross Margin" />
            <Stat value={`${SHELF_LIFE_DAYS} days`} label="Shelf Life" />
            <Stat value={`${READY_TIME_SECONDS} sec`} label="Ready Time" />
          </div>

          {/* CTA */}
          <div className="animate-fade-in-up animate-delay-500 flex flex-wrap gap-4 mt-10">
            <a
              href="#products"
              className="inline-flex items-center gap-2 px-6 py-3 bg-fire text-white font-medium rounded-lg hover:bg-fire/90 transition-all duration-200 glow-fire"
            >
              Explore Products ↓
            </a>
            <a
              href="#directory"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 text-white/80 font-medium rounded-lg border border-white/10 hover:bg-white/10 hover:text-white transition-all duration-200"
            >
              View Directory
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-left">
      <div className="text-xl font-bold text-warm-white">{value}</div>
      <div className="text-xs text-white/40 uppercase tracking-wider mt-0.5">{label}</div>
    </div>
  );
}
