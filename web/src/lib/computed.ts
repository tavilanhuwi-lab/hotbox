/**
 * Computation engine — derives ALL display values from config.
 *
 * Rule: Components NEVER do math. They receive pre-computed, formatted values.
 *       When config changes, everything re-computes automatically.
 */

import config from "./config";
import type {
  ProjectConfig,
  ProductConfig,
  ComputedProduct,
  ComputedRevenuePhase,
  ComputedStartupCost,
  ComputedFinancials,
} from "./types";
import { formatMNT, formatUSDRange, formatPct, formatMeal } from "./format";

// ─── Product Economics ──────────────────────────────────────────────────────

function computeProductCOGS(product: ProductConfig): {
  materialsCost: number;
  packagingCost: number;
  totalCOGS: number;
} {
  const materialsCost = product.components.reduce((sum, c) => sum + c.unitCost, 0);
  const packagingCost =
    product.packaging.vacuumBags.count * product.packaging.vacuumBags.unitCost +
    product.packaging.outerBox +
    product.packaging.label;
  const totalCOGS = materialsCost + packagingCost + product.laborCost;
  return { materialsCost, packagingCost, totalCOGS };
}

function computeProduct(product: ProductConfig): ComputedProduct {
  const { materialsCost, packagingCost, totalCOGS } = computeProductCOGS(product);
  const wholesaleMargin = (product.wholesalePrice - totalCOGS) / product.wholesalePrice;
  const retailMargin = (product.retailPrice - totalCOGS) / product.retailPrice;

  return {
    name: product.name,
    emoji: product.emoji,
    contents: product.components.map((c) => `${c.name} (${c.description})`),
    pairs: product.pairsWith,
    price: formatMNT(product.retailPrice, { compact: false }),
    cogs: formatMNT(totalCOGS, { compact: false }),
    margin: formatPct(wholesaleMargin),
    color: product.color,
    phase: product.phase,
    raw: {
      materialsCost,
      packagingCost,
      laborCost: product.laborCost,
      totalCOGS,
      wholesalePrice: product.wholesalePrice,
      retailPrice: product.retailPrice,
      wholesaleMargin,
      retailMargin,
    },
  };
}

// ─── Revenue Scenarios ──────────────────────────────────────────────────────

function computeRevenuePhase(
  scenario: ProjectConfig["revenueScenarios"][number],
  refProductCOGS: number,
  refProductWholesale: number
): ComputedRevenuePhase {
  const monthlyUnits = scenario.stores * scenario.unitsPerStorePerDay * scenario.daysPerMonth;
  const grossRevenue = monthlyUnits * refProductWholesale;
  // COGS includes spoilage: we produce more than we sell
  const productionUnits = monthlyUnits * (1 + scenario.spoilageRate);
  const cogs = productionUnits * refProductCOGS;
  const grossProfit = grossRevenue - cogs;
  const netProfit = grossProfit - scenario.fixedCosts;

  let status: "loss" | "breakeven" | "profit";
  if (netProfit < -100_000) status = "loss";
  else if (netProfit > 100_000) status = "profit";
  else status = "breakeven";

  return {
    phase: scenario.name,
    months: scenario.months,
    stores: scenario.stores,
    unitsDay: scenario.unitsPerStorePerDay,
    monthlyUnits,
    grossRevenue,
    cogs,
    grossProfit,
    fixedCosts: scenario.fixedCosts,
    netProfit,
    monthlyNet: formatMNT(netProfit),
    status,
  };
}

// ─── Startup Costs ──────────────────────────────────────────────────────────

function computeStartupCosts(costs: ProjectConfig["startupCosts"]): ComputedStartupCost[] {
  const totalHigh = costs.reduce((sum, c) => sum + c.high, 0);

  return costs.map((cost) => ({
    category: cost.category,
    low: formatMNT(cost.low),
    high: formatMNT(cost.high),
    pct: Math.round((cost.high / totalHigh) * 100),
    rawLow: cost.low,
    rawHigh: cost.high,
  }));
}

// ─── Aggregate Financials ───────────────────────────────────────────────────

function computeFinancials(cfg: ProjectConfig, refProduct: ComputedProduct, phases: ComputedRevenuePhase[]): ComputedFinancials {
  const totalLow = cfg.startupCosts.reduce((sum, c) => sum + c.low, 0);
  const totalHigh = cfg.startupCosts.reduce((sum, c) => sum + c.high, 0);

  const profitPerUnit = refProduct.raw.wholesalePrice - refProduct.raw.totalCOGS;
  // Base case fixed costs from first profitable scenario
  const baseFixedCosts = cfg.revenueScenarios[0]?.fixedCosts ?? 3_000_000;
  const breakevenUnits = Math.ceil(baseFixedCosts / profitPerUnit);

  // Find which phase first breaks even
  const breakevenPhaseIdx = phases.findIndex((p) => p.status !== "loss");
  const breakevenPhase = phases[breakevenPhaseIdx];
  const breakevenLabel = breakevenPhase
    ? `${breakevenPhase.months} (Base Case)`
    : "Not yet projected";

  // Year 1 cumulative (simplified: 2 months pilot, 2 growth, 8 scale)
  const monthWeights = [2, 2, 8]; // months per phase
  let year1Cumulative = 0;
  phases.forEach((p, i) => {
    const months = monthWeights[i] ?? 0;
    year1Cumulative += p.netProfit * months;
  });

  return {
    startupCost: {
      low: formatMNT(totalLow),
      high: formatMNT(totalHigh),
      usd: formatUSDRange(totalLow, totalHigh, cfg.currency.usdRate),
      rawLow: totalLow,
      rawHigh: totalHigh,
    },
    unitEconomics: {
      productionCost: formatMNT(refProduct.raw.totalCOGS, { compact: false }),
      wholesale: formatMNT(refProduct.raw.wholesalePrice, { compact: false }),
      retail: formatMNT(refProduct.raw.retailPrice, { compact: false }),
      grossMargin: refProduct.margin,
      consumerMeal: formatMeal(cfg.avgRamenPrice, refProduct.raw.retailPrice),
    },
    breakeven: breakevenLabel,
    breakevenUnitsPerMonth: breakevenUnits,
    year1Revenue: `${formatMNT(year1Cumulative)} cumulative (Base)`,
  };
}

// ═══════════════════════════════════════════════════════════════════════════════
// PUBLIC API — Everything components import comes from here
// ═══════════════════════════════════════════════════════════════════════════════

export const PRODUCTS: ComputedProduct[] = config.products.map(computeProduct);

const refProduct = PRODUCTS[config.referenceProduct] ?? PRODUCTS[0];
const refCOGS = refProduct.raw.totalCOGS;
const refWholesale = refProduct.raw.wholesalePrice;

export const REVENUE_PHASES: ComputedRevenuePhase[] = config.revenueScenarios.map((s) =>
  computeRevenuePhase(s, refCOGS, refWholesale)
);

export const STARTUP_COSTS: ComputedStartupCost[] = computeStartupCosts(config.startupCosts);

export const FINANCIALS: ComputedFinancials = computeFinancials(config, refProduct, REVENUE_PHASES);

// Pass-through exports (no computation needed)
export const BRAND = config.brand;
export const TIMELINE = config.timeline;
export const TEAM = config.team;
export const MARKETING_PHASES = config.marketing;
export const DIRECTORY_SECTIONS = config.directory;
export const SHELF_LIFE_DAYS = config.shelfLifeDays;
export const READY_TIME_SECONDS = config.readyTimeSeconds;
