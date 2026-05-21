import Image from "next/image";
import { Bullet, Section, SlideTitle, SourceLine, StatCard } from "@/components/slide-primitives";

/* -------------------------------------------------------------------------- */
/* 01 — Cover                                                                 */
/* -------------------------------------------------------------------------- */
export function CoverSlide() {
  return (
    <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <div>
        <p className="mb-6 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-primary">
          Ulaanbaatar · Pre-launch · 2026
        </p>
        <h1 className="font-serif text-6xl leading-[0.98] tracking-tight text-foreground sm:text-7xl lg:text-[88px]">
          A premium upgrade for Mongolia&apos;s favourite meal.
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
          HOT-BOX is a shelf-stable ramen topping kit designed for convenience
          stores and grocery shelves in Ulaanbaatar — built around how Mongolians
          already eat instant noodles.
        </p>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          <span>Category · Premium ramen kit</span>
          <span>Stage · Pre-pilot</span>
          <span>Round · Seed</span>
        </div>
      </div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-border bg-muted">
        <Image
          src="/images/hero-ramen.png"
          alt="Bowl of ramen with toppings"
          fill
          className="object-cover"
          priority
          sizes="(min-width: 1024px) 40vw, 100vw"
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 02 — Why this market                                                       */
/* -------------------------------------------------------------------------- */
export function MarketSlide() {
  return (
    <div className="flex flex-col gap-10">
      <SlideTitle
        eyebrow="The opportunity"
        title="Mongolia eats instant noodles. The category has nothing premium on the shelf."
        lead="Three grounded facts make this category investable today — convenience-store density, instant-noodle consumption, and a missing premium tier."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          value="700+"
          label="Korean-style convenience stores in Mongolia (CU + GS25 combined)"
          source="CU · BGF Retail / GS25 · Shunkhlai Group, 2024"
        />
        <StatCard
          value="Top 10"
          label="Mongolia in global per-capita instant-noodle consumption"
          source="World Instant Noodles Association (WINA), 2023"
        />
        <StatCard
          value="0"
          label="Locally produced premium ramen toppings on CVS shelves today"
          source="Founder retail audit, Ulaanbaatar 2025"
        />
        <StatCard
          value="~50%"
          label="Mongolia&apos;s population concentrated in Ulaanbaatar"
          source="National Statistics Office of Mongolia, 2024"
        />
        <StatCard
          value="12.8%"
          label="YoY food-price inflation — drives trade-up to better-value at-home meals"
          source="NSO consumer price bulletin, 2025"
        />
        <StatCard
          value="792k ₮"
          label="Monthly minimum wage as of April 2025 — anchors price ceiling"
          source="Government of Mongolia resolution, 2025"
        />
      </div>

      <SourceLine>
        All figures above are publicly verifiable. We deliberately exclude
        TAM/SAM/SOM until our Phase 0 store audit closes (see slide 08).
      </SourceLine>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 03 — The problem                                                           */
/* -------------------------------------------------------------------------- */
export function ProblemSlide() {
  return (
    <div className="flex flex-col gap-10">
      <SlideTitle
        eyebrow="The problem"
        title="A 1,500 ₮ noodle is a 1,500 ₮ meal. There is no honest way to make it better."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {[
          {
            t: "For the customer",
            d: "Instant ramen is the default lunch and late-night meal for office workers and students. The only ways to upgrade it today are a fried egg at home or a hot-deli combo that costs 8,000–12,000 ₮.",
          },
          {
            t: "For the retailer",
            d: "Convenience stores compete on hot-deli and ready meals. They have no shelf-stable, ambient SKU that lets a customer trade up the noodle they already buy.",
          },
          {
            t: "For the category",
            d: "Imported Korean toppings exist as 5,000–9,000 ₮ jars in specialty grocery, but not as single-serve, ambient, ramen-occasion SKUs at convenience-store price points.",
          },
        ].map((c) => (
          <div key={c.t} className="rounded-lg border border-border bg-card p-6">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-primary">
              {c.t}
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-foreground">
              {c.d}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 04 — The solution                                                          */
/* -------------------------------------------------------------------------- */
export function SolutionSlide() {
  return (
    <div className="flex flex-col gap-10">
      <SlideTitle
        eyebrow="The product"
        title="One SKU. Shelf-stable. Sits next to the noodles."
        lead="HOT-BOX v1 is a single-serve, ambient-stable flavour kit — seasoned oil sachet plus dehydrated topping mix — that turns a 1,500 ₮ instant ramen into a meal customers feel good about eating."
      />

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="overflow-hidden rounded-xl border border-border bg-muted">
          <Image
            src="/images/product-boxes.png"
            alt="HOT-BOX product packaging concept"
            width={1200}
            height={900}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col gap-5">
          <Section title="Why shelf-stable, not chilled">
            <ul className="flex flex-col gap-2.5">
              <Bullet>
                Ulaanbaatar&apos;s convenience-store cold chain is inconsistent.
                Ambient packaging removes the largest operational risk.
              </Bullet>
              <Bullet>
                Lower COGS, longer shelf life, no return-on-spoilage clauses with
                retailers.
              </Bullet>
              <Bullet>
                Lets us start in CVS, but also list in grocery, university kiosks,
                and on Tap and GoGo delivery without re-engineering the SKU.
              </Bullet>
            </ul>
          </Section>

          <Section title="What&apos;s explicitly out of scope for v1">
            <ul className="flex flex-col gap-2.5">
              <Bullet tone="bad">
                Chilled ajitama / chashu boxes. Moved to R&amp;D track. Cold-chain
                economics in UB do not support a 6,500 ₮ impulse SKU today.
              </Bullet>
              <Bullet tone="bad">
                Subscription / weekly packs. Distracts from the single-shelf bet.
              </Bullet>
            </ul>
          </Section>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 05 — Channel strategy                                                      */
/* -------------------------------------------------------------------------- */
const CHANNELS = [
  {
    name: "CU Mongolia",
    operator: "Premium Nexus",
    stores: "~490–545",
    role: "Anchor CVS — high traffic, K-food adjacency",
    status: "Target",
  },
  {
    name: "GS25 Mongolia",
    operator: "Shunkhlai Group",
    stores: "~200+",
    role: "Second CVS chain, late-night corridor coverage",
    status: "Target",
  },
  {
    name: "Circle K Mongolia",
    operator: "MAK Group",
    stores: "~20+",
    role: "Tertiary CVS, downtown footfall",
    status: "Secondary",
  },
  {
    name: "Emart / Nomin Supermarket",
    operator: "Altai Holding / Nomin Holding",
    stores: "Multi-format",
    role: "Premium grocery — better margin, lower velocity",
    status: "Phase 2",
  },
  {
    name: "GoGo / Tap delivery",
    operator: "Local food delivery apps",
    stores: "Digital",
    role: "Bundled with ramen as add-on; D2C signal",
    status: "Phase 2",
  },
  {
    name: "University kiosks (NUM, MUST, IU)",
    operator: "On-campus retail",
    stores: "Pilot doors",
    role: "Direct access to core 18–24 demographic",
    status: "Pilot",
  },
];

export function ChannelSlide() {
  return (
    <div className="flex flex-col gap-10">
      <SlideTitle
        eyebrow="Distribution"
        title="Six channels. We don&apos;t need CU to say yes first."
        lead="Distribution risk is the real risk in Mongolian food. We sequence channels so a single retailer&apos;s decision does not gate the launch."
      />

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr className="text-left font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              <th className="px-4 py-3 font-medium">Channel</th>
              <th className="px-4 py-3 font-medium">Operator</th>
              <th className="px-4 py-3 font-medium">Footprint</th>
              <th className="px-4 py-3 font-medium">Role in plan</th>
              <th className="px-4 py-3 font-medium">Stage</th>
            </tr>
          </thead>
          <tbody>
            {CHANNELS.map((c, idx) => (
              <tr
                key={c.name}
                className={idx % 2 === 0 ? "bg-card" : "bg-background"}
              >
                <td className="px-4 py-3 font-medium text-foreground">{c.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{c.operator}</td>
                <td className="px-4 py-3 font-mono text-xs tabular-nums text-foreground">
                  {c.stores}
                </td>
                <td className="px-4 py-3 text-muted-foreground">{c.role}</td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center rounded-full border border-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-foreground">
                    {c.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SourceLine>
        Store-count ranges based on operator press releases and franchisee
        disclosures, 2023–2024. Listing terms with each chain are unverified
        until Phase 0 (slide 08).
      </SourceLine>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 06 — Unit economics                                                        */
/* -------------------------------------------------------------------------- */
export function EconomicsSlide() {
  return (
    <div className="flex flex-col gap-10">
      <SlideTitle
        eyebrow="Unit economics"
        title="Honest ranges, not single-point fiction."
        lead="We use ranges because the inputs — egg prices, pork prices, listing fees, sell-through — are themselves ranges. We refuse to pitch a single number we cannot defend."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard value="3,900–4,900 ₮" label="Target retail price (incl. VAT)" source="Set below the 5,000 ₮ impulse threshold" />
        <StatCard value="1,400–1,800 ₮" label="Estimated COGS — shelf-stable v1" source="Internal BOM, pre-supplier-quote" />
        <StatCard value="35–45%" label="Estimated retailer margin" source="Typical Mongolian CVS terms" />
        <StatCard value="900–1,400 ₮" label="Estimated contribution margin / unit" source="Net of COGS, listing, shrink" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-6">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            What we are not claiming
          </p>
          <ul className="mt-4 flex flex-col gap-2.5">
            <Bullet tone="bad">
              No &quot;5 units per store per day&quot; sell-through. We have no data
              that supports a single point estimate.
            </Bullet>
            <Bullet tone="bad">
              No Year-1 profit projection. We are pre-pilot. Anything else is
              fan-fiction.
            </Bullet>
            <Bullet tone="bad">
              No fixed break-even unit number. Break-even depends on listing
              fees we have not yet been quoted.
            </Bullet>
          </ul>
        </div>

        <div className="rounded-lg border border-border bg-card p-6">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-primary">
            What we will commit to
          </p>
          <ul className="mt-4 flex flex-col gap-2.5">
            <Bullet tone="good">
              Lock COGS via three written supplier quotes before the pilot.
            </Bullet>
            <Bullet tone="good">
              Pilot in 10 doors for 8 weeks; report sell-through honestly,
              including the bad weeks.
            </Bullet>
            <Bullet tone="good">
              Update unit economics after pilot data, then raise expansion
              capital — not before.
            </Bullet>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 07 — Competition                                                           */
/* -------------------------------------------------------------------------- */
const COMPETITORS = [
  {
    who: "Imported Korean topping jars",
    where: "Specialty grocery (Emart, Nomin Premium)",
    price: "5,000–9,000 ₮",
    gap: "Wrong format, wrong occasion, wrong price tier for CVS.",
  },
  {
    who: "Hot-deli at CU / GS25",
    where: "In-store hot counter",
    price: "5,500–9,500 ₮",
    gap: "Substitute, not direct competitor. Different occasion (now) vs. ours (take-home / ritual).",
  },
  {
    who: "Local instant ramen brands",
    where: "All channels",
    price: "1,200–2,200 ₮",
    gap: "Complement, not competitor. We sit next to them on shelf.",
  },
  {
    who: "CU private-label RTE plant",
    where: "CU stores (own brand)",
    price: "Variable",
    gap: "Real future risk. Mitigation: brand, speed, and grocery / delivery channels they don&apos;t control.",
  },
];

export function CompetitionSlide() {
  return (
    <div className="flex flex-col gap-10">
      <SlideTitle
        eyebrow="Competitive landscape"
        title="No direct competitor today. One real future threat."
      />
      <div className="overflow-hidden rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr className="text-left font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              <th className="px-4 py-3 font-medium">Player</th>
              <th className="px-4 py-3 font-medium">Where</th>
              <th className="px-4 py-3 font-medium">Price</th>
              <th className="px-4 py-3 font-medium">How we differ</th>
            </tr>
          </thead>
          <tbody>
            {COMPETITORS.map((c, idx) => (
              <tr
                key={c.who}
                className={idx % 2 === 0 ? "bg-card" : "bg-background"}
              >
                <td className="px-4 py-3 font-medium text-foreground">{c.who}</td>
                <td className="px-4 py-3 text-muted-foreground">{c.where}</td>
                <td className="px-4 py-3 font-mono text-xs tabular-nums text-foreground">
                  {c.price}
                </td>
                <td
                  className="px-4 py-3 text-muted-foreground"
                  dangerouslySetInnerHTML={{ __html: c.gap }}
                />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <SourceLine>
        CU&apos;s ready-to-eat plant in Mongolia is publicly disclosed
        (Asia Business Daily, 2024). We treat it as the primary medium-term
        competitive risk, not a market-size proxy.
      </SourceLine>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 08 — Phase 0 plan                                                          */
/* -------------------------------------------------------------------------- */
const PHASES = [
  {
    n: "Phase 0",
    when: "Weeks 1–6",
    title: "Validate before building",
    bullets: [
      "10-store ramen audit across CU, GS25, Emart, Nomin",
      "200-respondent intercept on willingness-to-pay at the shelf",
      "Three written supplier quotes for oil, dehydrated mix, packaging",
      "Initial conversations with at least two of CU, GS25, Emart, Nomin",
    ],
  },
  {
    n: "Phase 1",
    when: "Weeks 7–14",
    title: "Pilot in 10 doors",
    bullets: [
      "Final SKU + lab-validated shelf life",
      "Listing in 10 pilot doors across two chains and one grocery",
      "8-week sell-through tracking with weekly reporting",
    ],
  },
  {
    n: "Phase 2",
    when: "Months 5–9",
    title: "Expand the channel mix",
    bullets: [
      "Roll out to 50–80 doors based on pilot data, not optimism",
      "Add GoGo / Tap delivery as bundled add-on",
      "Launch second flavour SKU only if first holds repeat-purchase",
    ],
  },
];

export function RoadmapSlide() {
  return (
    <div className="flex flex-col gap-10">
      <SlideTitle
        eyebrow="Roadmap"
        title="Three phases. Each one earns the right to the next."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        {PHASES.map((p) => (
          <div
            key={p.n}
            className="flex flex-col rounded-lg border border-border bg-card p-6"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-primary">
                {p.n}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {p.when}
              </span>
            </div>
            <h3 className="mt-3 font-serif text-2xl leading-snug text-foreground">
              {p.title}
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {p.bullets.map((b) => (
                <Bullet key={b}>{b}</Bullet>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 09 — SWOT                                                                  */
/* -------------------------------------------------------------------------- */
const SWOT = {
  S: [
    "Founding team combines food technology, culinary, and marketing — rare in Mongolian FMCG.",
    "Single-SKU focus removes operational complexity at launch.",
    "Shelf-stable format avoids cold-chain risk and matches existing CVS workflows.",
    "First-mover position in a category that does not yet exist on local shelves.",
  ],
  W: [
    "No retail relationships signed yet. Distribution is the binding constraint.",
    "Brand has zero awareness; we must earn shelf attention without a media budget.",
    "Mongolian FMCG production at <5,000 units/month carries high per-unit overhead.",
    "Founders have not previously scaled an FMCG product. We will need an experienced ops hire by Phase 2.",
  ],
  O: [
    "Korean and Japanese food culture is mainstream among Mongolians under 35.",
    "Six viable channels (CU, GS25, Circle K, Emart, Nomin, delivery) reduce single-retailer risk.",
    "Food inflation pushes consumers to upgrade affordable at-home meals rather than dine out.",
    "Adjacent SKUs — kimbap topping, broth booster, kids&apos; ramen — share the same supply chain.",
  ],
  T: [
    "CU operates its own ready-to-eat plant in Mongolia and can private-label a copy.",
    "Egg, pork, and oil prices are volatile; a 15% input-cost spike compresses margin meaningfully.",
    "Listing fees and consignment terms are non-transparent and can erase contribution margin.",
    "A failed pilot in CU damages the brand for the rest of the channel.",
  ],
};

export function SwotSlide() {
  const blocks: { k: keyof typeof SWOT; t: string; tone: "good" | "bad" | "default" }[] = [
    { k: "S", t: "Strengths", tone: "good" },
    { k: "W", t: "Weaknesses", tone: "bad" },
    { k: "O", t: "Opportunities", tone: "good" },
    { k: "T", t: "Threats", tone: "bad" },
  ];
  return (
    <div className="flex flex-col gap-10">
      <SlideTitle
        eyebrow="SWOT"
        title="An honest read on where we stand."
        lead="Each item below corresponds to a decision we have already made — or a risk we are explicitly buying."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        {blocks.map((b) => (
          <div key={b.k} className="rounded-lg border border-border bg-card p-6">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-3xl text-primary">{b.k}</span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                {b.t}
              </span>
            </div>
            <ul className="mt-4 flex flex-col gap-2.5">
              {SWOT[b.k].map((it) => (
                <Bullet key={it} tone={b.tone}>
                  {it}
                </Bullet>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 10 — Team                                                                  */
/* -------------------------------------------------------------------------- */
const TEAM = [
  {
    role: "Food Technologist",
    desc: "Owns formulation, lab-validated shelf life, and food-safety compliance.",
  },
  {
    role: "Chef / Product Lead",
    desc: "Defines flavour direction and the eating experience that wins repeat purchase.",
  },
  {
    role: "Brand & Growth Lead",
    desc: "Owns retail relationships, packaging, and the early creator-led marketing motion.",
  },
];

export function TeamSlide() {
  return (
    <div className="flex flex-col gap-10">
      <SlideTitle
        eyebrow="Team"
        title="Three founders. One product. No FMCG-debt assumed."
        lead="The team is built around the three things that decide whether a packaged-food product ships in Mongolia: it&apos;s safe, it tastes right, and a retailer agrees to stock it."
      />
      <div className="grid gap-6 sm:grid-cols-3">
        {TEAM.map((m) => (
          <div key={m.role} className="rounded-lg border border-border bg-card p-6">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-primary">
              Founder
            </p>
            <h3 className="mt-2 font-serif text-2xl leading-snug text-foreground">
              {m.role}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              {m.desc}
            </p>
          </div>
        ))}
      </div>
      <SourceLine>
        Names and bios held back in this version of the deck and shared on
        request.
      </SourceLine>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 11 — Risks & mitigations                                                   */
/* -------------------------------------------------------------------------- */
const RISKS = [
  {
    risk: "Retailers say no, or terms erode the unit",
    mit: "Six channels in plan. Walk away from any chain whose listing fees push contribution margin below 700 ₮.",
  },
  {
    risk: "Customer won&apos;t pay 3,900–4,900 ₮ on top of a 1,500 ₮ noodle",
    mit: "Phase 0 intercepts test revealed price, not stated price. If WTP doesn&apos;t clear, we reformulate or kill v1.",
  },
  {
    risk: "Input-cost inflation compresses margin",
    mit: "Lock 90-day pricing with two suppliers; build margin headroom into the pricing band, not point price.",
  },
  {
    risk: "CU launches a private-label copy",
    mit: "Brand-led demand in non-CU channels (GS25, grocery, delivery, campus) before CU can ship a clone.",
  },
];

export function RiskSlide() {
  return (
    <div className="flex flex-col gap-10">
      <SlideTitle
        eyebrow="Risks"
        title="The four things that can kill this — and what we will do about each."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {RISKS.map((r) => (
          <div key={r.risk} className="rounded-lg border border-border bg-card p-6">
            <p
              className="font-serif text-xl leading-snug text-foreground"
              dangerouslySetInnerHTML={{ __html: r.risk }}
            />
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              {r.mit}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 12 — The ask                                                               */
/* -------------------------------------------------------------------------- */
export function AskSlide() {
  return (
    <div className="flex flex-col gap-10">
      <SlideTitle
        eyebrow="The ask"
        title="Seed capital for Phase 0 and the 10-door pilot. Not for hype."
        lead="We are raising a focused seed round to close validation gaps and run a real pilot before any expansion spend."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          value="Phase 0"
          label="Store audit, intercept survey, supplier quotes, retailer conversations"
        />
        <StatCard
          value="Phase 1"
          label="Final SKU, lab shelf-life validation, 10-door pilot, 8-week sell-through"
        />
        <StatCard
          value="Decision gate"
          label="Continue, pivot or stop based on pilot data — disclosed honestly to investors"
        />
      </div>
      <div className="rounded-lg border border-border bg-card p-6">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-primary">
          What we will not do with this capital
        </p>
        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
          <Bullet tone="bad">Pre-buy ad inventory before pilot data exists.</Bullet>
          <Bullet tone="bad">Hire a sales team before retail relationships are signed.</Bullet>
          <Bullet tone="bad">Build chilled SKUs whose unit economics we cannot defend.</Bullet>
          <Bullet tone="bad">Quote a Year-1 revenue number we have no basis for.</Bullet>
        </ul>
      </div>
      <p className="font-serif text-2xl leading-snug text-foreground">
        We would rather show you a real pilot in 90 days than a beautiful
        forecast today.
      </p>
    </div>
  );
}
