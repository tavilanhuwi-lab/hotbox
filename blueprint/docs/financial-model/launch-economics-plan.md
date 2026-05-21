# Launch Economics Plan - May 2026 Sanity Check

> Use this as the current economics authority until real pilot data replaces it.
> The older unit-economics and revenue-projection files are useful drafts, but
> their headline claims are not safe for a launch pitch.

---

## Verdict

The current chilled egg/pork HOT-BOX math does not check out as a scale story.
It can support a small R&D or showcase pilot, but not a confident retail launch
at 6,500 MNT retail / 4,000 MNT wholesale.

The cleaner launch path is a shelf-stable ramen booster first: dry toppings plus
oil or sauce sachet. It tests the real commercial question - whether ramen
buyers will add an upgrade product - without cold-chain spoilage, 14-day
shelf-life risk, and cooked meat/egg production overhead.

---

## Grounded Data Anchors

These are planning anchors, not final supplier quotes.

| Area | Current planning anchor | Source |
|---|---:|---|
| CU channel size | CU reports 545+ stores nationwide in Mongolia | [Premium Nexus](https://www.premiumnexus.mn/about-us) |
| CU infrastructure | CU had about 490 stores by end-June 2025 and a ready-to-eat plant sized for hundreds of stores | [Asia Business Daily](https://view.asiae.co.kr/en/article/2025070808361972408) |
| GS25 channel size | GS25 Mongolia expanded to 200+ branches within two years | [Shunkhlai Group](https://www.sg.mn/en/business-sector/trade/0/) |
| UB food inflation | Ulaanbaatar food prices were up 12.8% year over year in February 2026 | [NSO Feb 2026 bulletin](https://www.nso.mn/uploads/1773919482542-Bulletin_2026_I-II%20en.pdf) |
| UB beef anchor | Average UB beef price was 28,812 MNT/kg in February 2026 | [NSO Feb 2026 bulletin](https://www.nso.mn/uploads/1773919482542-Bulletin_2026_I-II%20en.pdf) |
| Egg anchor | UB eggs commonly range around 400-700 MNT each | [Data.mn grocery prices](https://data.mn/en/data/weekly-grocery-prices-ulaanbaatar) |
| Wage floor | Mongolia minimum wage is 792,000 MNT/month from April 1, 2025 | [WageIndicator](https://wageindicator.org/work/minimum-wage/countries/mongolia/) |
| Electricity anchor | Average electricity tariff was raised toward 280 MNT/kWh from Nov 2024 | [Energy Regulatory Commission](https://erc.gov.mn/en/print/1033?date=true) |
| Retail margin proxy | Convenience packaged goods often need 25-35% margin; prepared food can need 40-60% | [Wexford Insurance](https://www.wexfordins.com/post/is-owning-a-convenience-store-profitable) |
| Vacuum-pack safety | Chilled VP/MAP foods over 10 days need additional controls for C. botulinum risk | [UK Food Standards Agency](https://www.food.gov.uk/business-guidance/vacuum-packaging?navref=quicklink) |

---

## Current Repo Math Corrections

| Claim or assumption | Why it fails | Corrected view |
|---|---|---|
| "Break-even at 2,000 units/month" | Uses 3,000,000 / 1,500 and ignores the same file's 10% spoilage assumption. | Under the old draft assumptions, contribution is about 1,222-1,250 MNT/sold unit, so break-even is about 2,400-2,455 units/month before any cost realism. |
| "Investment payback in Month 5" | Month 5 only turns cumulative operating P&L positive by 1.375M MNT. It does not repay the 24.2M-33.8M MNT startup investment. | Under the old optimistic base table, startup payback is closer to Month 9 before tax. Under realistic chilled COGS, payback is not proven. |
| "5 units/store/day is all we need" | At 5 stores, that is only 750 units/month. It is still loss-making in the old pilot table and much worse under realistic COGS. | Use units/store/day as a pilot signal, not a break-even claim. Break-even depends on contribution margin and fixed costs. |
| 2,500 MNT chilled COGS | Excludes cooked-meat yield loss, real labor, cold delivery, QA/lab drag, packaging reality, and shrink. | Base-case sold-unit COGS for chilled egg/meat is closer to 5,000-6,000 MNT until proven otherwise. |
| 200 MNT labor/unit | Minimum-wage labor at 900-1,200 units/month/person is already about 660-880 MNT/unit before management time. | Model loaded labor at 650-1,000 MNT/unit for chilled pilot production. |
| Scale phase: 11,250-21,000 units/month | Production doc says 3 people can produce 3,000-3,600 boxes/month. | Network-scale volume needs a different facility, more staff, or a co-packer. It is not just "2-3 dedicated staff." |
| 14-day chilled shelf life | This is a target, not a validated shelf life. Vacuum-packed chilled ready-to-eat food over 10 days needs serious controls and evidence. | Do not pitch chilled retail scale until shelf life is lab-validated and cold-chain handling is proven. |

---

## Economics Formula

Use these formulas for every scenario:

```text
wholesale revenue = retail price * (1 - retailer margin)
sold-unit COGS = direct COGS / (1 - shrink rate)
contribution per sold unit = wholesale revenue - sold-unit COGS
operating break-even units/month = monthly fixed costs / contribution per sold unit
startup payback = startup investment / monthly net profit after operating break-even
```

Do not call a month "payback" unless cumulative net profit has recovered the
startup investment, not just monthly operating losses.

---

## Chilled Classic Box: Economics Reality

Assume the current draft price: 6,500 MNT retail and about 4,000 MNT wholesale.

| Case | Direct COGS before shrink | Shrink | Sold-unit COGS | Contribution/unit | Verdict |
|---|---:|---:|---:|---:|---|
| Old draft only | 2,500 | 10% | 2,778 | 1,222 | Mathematically possible, but cost base is not credible. |
| Aggressive real case | 3,100 | 8% | 3,370 | 630 | Thin. Needs dense routes and low fixed cost. |
| Base real case | 4,700 | 15% | 5,529 | -1,529 | Negative before fixed costs. |
| Conservative pilot | 6,600 | 25% | 8,800 | -4,800 | Dead on arrival. |

Base-case chilled COGS logic:

| Cost block | Base estimate |
|---|---:|
| Egg | 620 MNT |
| Pork after cooked yield loss | 1,450 MNT |
| Marinade/sauce | 160 MNT |
| Greens/nori/sesame | 300 MNT |
| Bags + outer box + label | 1,150 MNT |
| Batch labor | 650 MNT |
| Utilities/sanitation | 150 MNT |
| Delivery/restock | 250 MNT |
| Direct COGS before shrink | 4,730 MNT |
| Sold-unit COGS at 15% shrink | 5,565 MNT |

To get a healthy producer gross margin on chilled base COGS, wholesale would
need to be around 8,500-9,500 MNT. With a normal retailer margin, consumer
retail moves toward 13,000-15,000 MNT. That is no longer an impulse ramen
add-on.

Conclusion: keep chilled egg/pork as an R&D, tasting, investor-demo, or later
premium SKU. Do not make it the first economics-led retail launch.

---

## Shelf-Stable Booster: Launch Economics

Recommended first commercial SKU: chili-garlic oil sachet plus dry nori/sesame
or seasoning packet. No egg, no pork, no refrigerated shelf-life claim.

| Case | Retail | Retailer margin | Wholesale | Sold-unit COGS | Contribution/unit | Monthly fixed cost | Break-even/month |
|---|---:|---:|---:|---:|---:|---:|---:|
| Conservative | 3,900 | 35% | 2,535 | 2,100 | 435 | 1,500,000 | 3,449 units |
| Base | 4,900 | 35% | 3,185 | 1,800 | 1,385 | 1,800,000 | 1,300 units |
| Aggressive | 5,900 | 30% | 4,130 | 1,600 | 2,530 | 2,200,000 | 870 units |

Base-case shelf-stable COGS logic:

| Cost block | Base estimate |
|---|---:|
| Oil/seasoning/dry inclusions | 550 MNT |
| Pouch/sleeve/label | 550 MNT |
| Labor | 250 MNT |
| Utilities | 60 MNT |
| Ambient distribution | 100 MNT |
| Shrink allowance | 90 MNT |
| Sold-unit COGS | 1,600 MNT |

Economics target:

- Retail: 4,500-4,900 MNT.
- Wholesale: 2,700-3,200 MNT.
- Sold-unit COGS: <=1,800 MNT.
- Contribution: >=1,000 MNT/unit.
- Break-even: reachable at roughly 1,800-2,800 units/month depending on fixed cost.

---

## Launch Plan

### Phase 0 - Quote and Field Validation

Duration: 2-3 weeks.

Do not spend real launch money until these are collected:

- 3 supplier quotes for pouches, labels, and sleeve/card packaging at 500 / 1,000 / 5,000 units.
- Ingredient quote sheet for oil, garlic/chili, nori, sesame, seasoning, sachets, and cartons.
- 10-store ramen audit: ramen prices, hot-water station placement, visible side-item behavior, and peak time traffic.
- 20-customer intercept: current ramen spend, willingness to add 3,900 / 4,900 / 5,900 MNT booster, and top flavor preference.
- Written retailer answer on margin, consignment, returns, shelf placement, and whether outside POS material is allowed.

### Phase 1 - Shelf-Stable Booster Pilot

Duration: 21-30 days.

Pilot shape:

| Item | Target |
|---|---|
| Stores | 3-5 carefully selected high-ramen stores |
| Units/store/day target | 4-6 sold units |
| Price test | 3,900 vs 4,900 MNT, or 4,900 MNT with promo bundle |
| Opening inventory | 20-30 units/store, replenished twice weekly |
| Sampling | Founder-led at peak ramen hours |
| Tracking | Store, date, units delivered, units sold, returns, stockouts, buyer comments |

Continue only if:

- Contribution is at least 1,000 MNT per sold unit.
- Sell-through is at least 4 units/store/day after the first 7 days.
- Shrink/returns stay under 5%.
- At least 30 customer responses show that 4,500-4,900 MNT feels acceptable.
- Stores reorder without founder pressure.

### Phase 2 - Controlled Growth

Duration: 45-60 days.

Move to 10-15 stores only after Phase 1 passes. The point is to prove route
density, reorder behavior, and production rhythm.

Go targets:

- 1,500+ units/month at positive contribution.
- Delivery/restock time under 6 hours/week.
- No stockout rate above 10%.
- Unit COGS stays within 10% of plan after waste and replacements.
- Repeat purchase or QR-survey intent above 25%.

### Phase 3 - Chilled R&D Track

Run chilled Classic separately from the booster launch.

Chilled SKU can graduate only if:

- Lab-validated shelf life is proven, with controls for vacuum-packed chilled ready-to-eat food.
- Cold-chain process keeps product at required temperature through delivery and store handling.
- Sold-unit COGS is below 3,500 MNT or a higher retail price is proven acceptable.
- Retailer accepts margin and returns terms that leave at least 1,500 MNT contribution/unit.
- Production can reach 100+ units/day without unpaid family labor hiding the real cost.

---

## Go / No-Go Dashboard

| Metric | Green | Yellow | Red |
|---|---:|---:|---:|
| Contribution/unit, booster | >=1,000 | 500-999 | <500 |
| Units/store/day | >=5 | 3-4 | <3 |
| Shrink/returns | <=5% | 6-10% | >10% |
| Retailer margin | <=35% | 36-40% | >40% |
| Monthly break-even volume | <=2,500 | 2,501-4,000 | >4,000 |
| Chilled shelf-life proof | Lab-validated | In testing | Claim only |
| Chilled sold-unit COGS | <=3,500 | 3,501-4,500 | >4,500 |

---

## Pitch-Deck Numbers To Use Now

Use:

- "Pilot goal: prove 4-6 units per store per day in selected high-ramen stores."
- "Booster target contribution: 1,000+ MNT per sold unit."
- "Operating break-even target: below 2,500 units/month for the first scalable SKU."
- "Chilled egg/pork is a premium R&D SKU until shelf life and COGS are proven."
- "Launch economics will be updated from supplier quotes and store-level sell-through."

Do not use:

- "5 units per store per day is all we need."
- "Break-even at 2,000 units/month."
- "Investment payback in 5 months."
- "Year 1 profit around 70M MNT."
- "14-day shelf life" as a proven claim.

