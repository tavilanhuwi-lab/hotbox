import config from "./config";
import type {
  ComputedFinancials,
  ComputedProduct,
  ComputedRevenuePhase,
  ComputedStartupCost,
  ProductConfig,
  RevenueScenario,
  SensitivityCell,
} from "./types";
import { formatMeal, formatMNT, formatPct, formatUSDRange } from "./format";

function computeProductCOGS(product: ProductConfig) {
  const materialsCost = product.components.reduce((sum, component) => sum + component.unitCost, 0);
  const packagingCost =
    product.packaging.vacuumBags.count * product.packaging.vacuumBags.unitCost +
    product.packaging.outerBox +
    product.packaging.label;
  const totalCOGS = materialsCost + packagingCost + product.laborCost;

  return { materialsCost, packagingCost, totalCOGS };
}

function assertFiniteNumber(value: number, label: string) {
  if (!Number.isFinite(value)) {
    throw new Error(`Invalid HOT-BOX config: ${label} must be finite.`);
  }
}

function assertPositiveNumber(value: number, label: string) {
  assertFiniteNumber(value, label);
  if (value <= 0) {
    throw new Error(`Invalid HOT-BOX config: ${label} must be greater than 0.`);
  }
}

function getReferenceProduct(products: ComputedProduct[]) {
  if (products.length === 0) {
    throw new Error("Invalid HOT-BOX config: at least one product is required.");
  }

  const product = products[config.referenceProduct];
  if (!product) {
    throw new Error(
      `Invalid HOT-BOX config: referenceProduct index ${config.referenceProduct} is out of range.`
    );
  }

  return product;
}

function getPilotScenario() {
  const scenario = config.revenueScenarios[0];
  if (!scenario) {
    throw new Error("Invalid HOT-BOX config: at least one revenue scenario is required.");
  }

  return scenario;
}

function validateScenario(scenario: RevenueScenario) {
  assertPositiveNumber(scenario.stores, `${scenario.name}.stores`);
  assertPositiveNumber(scenario.unitsPerStorePerDay, `${scenario.name}.unitsPerStorePerDay`);
  assertPositiveNumber(scenario.daysPerMonth, `${scenario.name}.daysPerMonth`);
  assertPositiveNumber(scenario.fixedCosts, `${scenario.name}.fixedCosts`);

  if (scenario.spoilageRate < 0 || scenario.spoilageRate >= 1) {
    throw new Error(
      `Invalid HOT-BOX config: ${scenario.name}.spoilageRate must be >= 0 and < 1.`
    );
  }
}

function computeProduct(product: ProductConfig): ComputedProduct {
  const { materialsCost, packagingCost, totalCOGS } = computeProductCOGS(product);
  const producerMargin = (product.wholesalePrice - totalCOGS) / product.wholesalePrice;
  const retailerMargin = (product.retailPrice - product.wholesalePrice) / product.retailPrice;

  return {
    name: product.name,
    role: product.role,
    launchStatus: product.launchStatus,
    shortDescription: product.shortDescription,
    contents: product.components.map((component) => `${component.qty} ${component.name} - ${component.description}`),
    pairings: product.pairings,
    buyerNotes: product.buyerNotes,
    riskNotes: product.riskNotes,
    price: formatMNT(product.retailPrice, { compact: false }),
    wholesale: formatMNT(product.wholesalePrice, { compact: false }),
    cogs: formatMNT(totalCOGS, { compact: false }),
    producerMargin: formatPct(producerMargin),
    retailerMargin: formatPct(retailerMargin),
    color: product.color,
    raw: {
      materialsCost,
      packagingCost,
      laborCost: product.laborCost,
      totalCOGS,
      wholesalePrice: product.wholesalePrice,
      retailPrice: product.retailPrice,
      producerMargin,
      retailerMargin,
    },
  };
}

function capacityForTeam(teamSize: RevenueScenario["plannedTeamSize"]) {
  const capacity = config.productionCapacity.find((item) => item.teamSize === teamSize);
  return capacity?.dailyHigh ?? 0;
}

function computeRevenuePhase(
  scenario: RevenueScenario,
  refProduct: ComputedProduct
): ComputedRevenuePhase {
  validateScenario(scenario);
  const soldUnits = scenario.stores * scenario.unitsPerStorePerDay * scenario.daysPerMonth;
  const productionUnits = Math.ceil(soldUnits / (1 - scenario.spoilageRate));
  const grossRevenue = soldUnits * refProduct.raw.wholesalePrice;
  const cogsAfterSpoilage = productionUnits * refProduct.raw.totalCOGS;
  const grossProfit = grossRevenue - cogsAfterSpoilage;
  const netProfit = grossProfit - scenario.fixedCosts;
  const requiredDailyCapacity = scenario.stores * scenario.unitsPerStorePerDay;
  const availableDailyCapacity = capacityForTeam(scenario.plannedTeamSize);
  const capacityGap = requiredDailyCapacity - availableDailyCapacity;
  const utilization = availableDailyCapacity > 0 ? requiredDailyCapacity / availableDailyCapacity : Infinity;
  const capacityStatus =
    capacityGap > 0 ? "blocked" : utilization >= 0.85 ? "tight" : "feasible";

  return {
    name: scenario.name,
    phase: scenario.phase,
    durationMonths: scenario.durationMonths,
    stores: scenario.stores,
    unitsPerStorePerDay: scenario.unitsPerStorePerDay,
    daysPerMonth: scenario.daysPerMonth,
    soldUnits,
    productionUnits,
    grossRevenue,
    cogsAfterSpoilage,
    grossProfit,
    fixedCosts: scenario.fixedCosts,
    netProfit,
    requiredDailyCapacity,
    availableDailyCapacity,
    capacityGap,
    capacityStatus,
    plannedTeamSize: scenario.plannedTeamSize,
    formatted: {
      grossRevenue: formatMNT(grossRevenue),
      cogsAfterSpoilage: formatMNT(cogsAfterSpoilage),
      grossProfit: formatMNT(grossProfit),
      fixedCosts: formatMNT(scenario.fixedCosts),
      netProfit: formatMNT(netProfit, { forceSign: true }),
      productionUnits: productionUnits.toLocaleString("en-US"),
    },
    note: scenario.note,
  };
}

function computeStartupCosts(): ComputedStartupCost[] {
  const totalHigh = config.startupCosts.reduce((sum, item) => sum + item.high, 0);
  assertPositiveNumber(totalHigh, "startupCosts total high");

  return config.startupCosts.map((item) => ({
    category: item.category,
    low: formatMNT(item.low),
    high: formatMNT(item.high),
    pct: Math.min(100, Math.max(0, Math.round((item.high / totalHigh) * 100))),
    note: item.note,
    rawLow: item.low,
    rawHigh: item.high,
  }));
}

function findInvestmentPayback(phases: ComputedRevenuePhase[], startupMidpoint: number) {
  let month = 0;
  let cumulative = -startupMidpoint;

  for (const phase of phases) {
    for (let i = 0; i < phase.durationMonths; i++) {
      month += 1;
      cumulative += phase.netProfit;
      if (cumulative >= 0) {
        return {
          label: `Month ${month}`,
          month,
          cumulativeAfterPlan: formatMNT(cumulative, { forceSign: true }),
        };
      }
    }
  }

  return {
    label: "Not paid back inside current plan",
    month: null,
    cumulativeAfterPlan: formatMNT(cumulative, { forceSign: true }),
  };
}

function computeFinancials(
  refProduct: ComputedProduct,
  phases: ComputedRevenuePhase[]
): ComputedFinancials {
  const totalLow = config.startupCosts.reduce((sum, item) => sum + item.low, 0);
  const totalHigh = config.startupCosts.reduce((sum, item) => sum + item.high, 0);
  const midpoint = Math.round((totalLow + totalHigh) / 2);
  const pilot = getPilotScenario();
  const contributionAfterSpoilage =
    refProduct.raw.wholesalePrice - refProduct.raw.totalCOGS / (1 - pilot.spoilageRate);
  assertPositiveNumber(contributionAfterSpoilage, "reference product contribution after spoilage");
  const breakEvenUnitsPerMonth = Math.ceil(pilot.fixedCosts / contributionAfterSpoilage);
  const breakEvenUnitsPerDay = Math.ceil(breakEvenUnitsPerMonth / pilot.daysPerMonth);
  const workingCapital = config.startupCosts.find((item) => item.key === "working-capital")?.high ?? 0;
  const pilotBurn = Math.abs(phases[0]?.netProfit ?? 0);
  const runwayMonths = pilotBurn > 0 ? Number((workingCapital / pilotBurn).toFixed(1)) : 0;

  return {
    startupCost: {
      low: formatMNT(totalLow),
      high: formatMNT(totalHigh),
      midpoint: formatMNT(midpoint),
      usd: formatUSDRange(totalLow, totalHigh, config.currency.usdRate),
      rawLow: totalLow,
      rawHigh: totalHigh,
      rawMidpoint: midpoint,
    },
    unitEconomics: {
      productionCost: formatMNT(refProduct.raw.totalCOGS, { compact: false }),
      wholesale: formatMNT(refProduct.raw.wholesalePrice, { compact: false }),
      retail: formatMNT(refProduct.raw.retailPrice, { compact: false }),
      consumerMeal: formatMeal(config.avgRamenPrice, refProduct.raw.retailPrice),
      contributionAfterSpoilage: formatMNT(contributionAfterSpoilage, { compact: false }),
      producerMargin: refProduct.producerMargin,
      retailerMargin: refProduct.retailerMargin,
      rawContributionAfterSpoilage: contributionAfterSpoilage,
    },
    breakEven: {
      unitsPerMonth: breakEvenUnitsPerMonth,
      unitsPerDay: breakEvenUnitsPerDay,
      formula: "fixed costs / (wholesale - COGS / (1 - spoilage))",
    },
    payback: findInvestmentPayback(phases, midpoint),
    runway: {
      months: runwayMonths,
      label: `${runwayMonths} months at pilot burn`,
    },
  };
}

function computeSensitivity(refProduct: ComputedProduct): SensitivityCell[] {
  const spoilageRates = [0.05, 0.1, 0.15, 0.25];
  const unitsPerStoreOptions = [3, 5, 8];
  const pilot = getPilotScenario();
  const fixedCosts = pilot.fixedCosts;
  const daysPerMonth = pilot.daysPerMonth;

  return spoilageRates.flatMap((spoilageRate) =>
    unitsPerStoreOptions.map((unitsPerStorePerDay) => {
      const contribution = refProduct.raw.wholesalePrice - refProduct.raw.totalCOGS / (1 - spoilageRate);
      assertPositiveNumber(contribution, `sensitivity contribution at ${spoilageRate}`);
      const monthlyUnitsNeeded = Math.ceil(fixedCosts / contribution);
      const dailyUnitsNeeded = Math.ceil(monthlyUnitsNeeded / daysPerMonth);

      return {
        spoilageRate,
        unitsPerStorePerDay,
        storesNeededForBreakeven: Math.ceil(dailyUnitsNeeded / unitsPerStorePerDay),
        dailyUnitsNeeded,
        contribution: formatMNT(contribution, { compact: false }),
      };
    })
  );
}

export const BRAND = config.brand;
export const MARKET_PROOF = config.marketProof;
export const BUYER = config.buyer;
export const PRODUCTS: ComputedProduct[] = config.products.map(computeProduct);
export const PRODUCTION_CAPACITY = config.productionCapacity;
export const REQUIREMENT_GROUPS = config.requirementGroups;
export const SUPPLIER_NEEDS = config.supplierNeeds;
export const WORKFLOW = config.workflow;
export const PILOT_GATES = config.pilotGates;
export const LAUNCH_STAGES = config.launchStages;
export const TEAM = config.team;
export const MARKETING_PHASES = config.marketing;
export const RESEARCH_GAPS = config.researchGaps;
export const SOURCE_NOTES = config.sourceNotes;
export const TARGET_SHELF_LIFE_DAYS = config.targetShelfLifeDays;
export const READY_TIME_SECONDS = config.readyTimeSeconds;

export const REFERENCE_PRODUCT = getReferenceProduct(PRODUCTS);
export const PILOT_SCENARIO = getPilotScenario();

export const REVENUE_PHASES: ComputedRevenuePhase[] = config.revenueScenarios.map((scenario) =>
  computeRevenuePhase(scenario, REFERENCE_PRODUCT)
);
export const STARTUP_COSTS: ComputedStartupCost[] = computeStartupCosts();
export const FINANCIALS: ComputedFinancials = computeFinancials(REFERENCE_PRODUCT, REVENUE_PHASES);
export const SENSITIVITY: SensitivityCell[] = computeSensitivity(REFERENCE_PRODUCT);

export { default as config } from "./config";
