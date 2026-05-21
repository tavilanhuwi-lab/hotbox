// Raw config types: these are the business assumptions the site is built from.

export interface BrandConfig {
  name: string;
  tagline: string;
  status: string;
  description: string;
  pilotWindow: string;
}

export interface MarketProof {
  label: string;
  value: string;
  note: string;
  source: string;
}

export interface ProductComponent {
  name: string;
  description: string;
  qty: string;
  unitCost: number;
}

export interface ProductConfig {
  name: string;
  role: string;
  launchStatus: string;
  shortDescription: string;
  components: ProductComponent[];
  packaging: {
    vacuumBags: { count: number; unitCost: number };
    outerBox: number;
    label: number;
  };
  laborCost: number;
  wholesalePrice: number;
  retailPrice: number;
  pairings: string[];
  buyerNotes: string[];
  riskNotes: string[];
  color: "fire" | "gold" | "steam" | "sage";
}

export interface BuyerConfig {
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  steps: { title: string; detail: string }[];
  valuePoints: { label: string; value: string; detail: string }[];
  safetyNotes: string[];
  allergens: string[];
  faq: { question: string; answer: string }[];
}

export interface RevenueScenario {
  name: string;
  phase: string;
  durationMonths: number;
  stores: number;
  unitsPerStorePerDay: number;
  daysPerMonth: number;
  fixedCosts: number;
  spoilageRate: number;
  plannedTeamSize: 1 | 2 | 3;
  note: string;
}

export interface StartupCostItem {
  key:
    | "equipment"
    | "facility"
    | "compliance"
    | "first-run"
    | "marketing"
    | "working-capital";
  category: string;
  low: number;
  high: number;
  note: string;
}

export interface ProductionCapacity {
  teamSize: 1 | 2 | 3;
  dailyLow: number;
  dailyHigh: number;
  monthlyLow: number;
  monthlyHigh: number;
  note: string;
}

export interface RequirementGroup {
  title: string;
  owner: string;
  status: "not-started" | "in-progress" | "blocked" | "ready";
  items: string[];
}

export interface SupplierNeed {
  item: string;
  pilotWeeklyQty: string;
  sourceType: string;
  action: string;
}

export interface WorkflowStep {
  title: string;
  duration: string;
  actions: string[];
}

export interface PilotGate {
  metric: string;
  target: string;
  why: string;
}

export interface LaunchStage {
  stage: string;
  timing: string;
  objective: string;
  actions: string[];
  passGate: string;
}

export interface TeamMember {
  role: string;
  person: string;
  responsibility: string;
  immediateDeliverable: string;
}

export interface MarketingPhase {
  phase: string;
  timing: string;
  goal: string;
  moves: string[];
  metric: string;
}

export interface ResearchGap {
  title: string;
  risk: "critical" | "high" | "medium";
  missing: string;
  nextAction: string;
}

export interface SourceNote {
  label: string;
  detail: string;
  url: string;
}

export interface ProjectConfig {
  brand: BrandConfig;
  currency: {
    symbol: string;
    code: string;
    usdRate: number;
  };
  avgRamenPrice: number;
  targetShelfLifeDays: number;
  readyTimeSeconds: number;
  referenceProduct: number;
  marketProof: MarketProof[];
  buyer: BuyerConfig;
  products: ProductConfig[];
  revenueScenarios: RevenueScenario[];
  startupCosts: StartupCostItem[];
  productionCapacity: ProductionCapacity[];
  requirementGroups: RequirementGroup[];
  supplierNeeds: SupplierNeed[];
  workflow: WorkflowStep[];
  pilotGates: PilotGate[];
  launchStages: LaunchStage[];
  team: TeamMember[];
  marketing: MarketingPhase[];
  researchGaps: ResearchGap[];
  sourceNotes: SourceNote[];
}

// Computed types: these are derived from config.ts and consumed by components.

export interface ComputedProduct {
  name: string;
  role: string;
  launchStatus: string;
  shortDescription: string;
  contents: string[];
  pairings: string[];
  buyerNotes: string[];
  riskNotes: string[];
  price: string;
  wholesale: string;
  cogs: string;
  producerMargin: string;
  retailerMargin: string;
  color: ProductConfig["color"];
  raw: {
    materialsCost: number;
    packagingCost: number;
    laborCost: number;
    totalCOGS: number;
    wholesalePrice: number;
    retailPrice: number;
    producerMargin: number;
    retailerMargin: number;
  };
}

export interface ComputedRevenuePhase {
  name: string;
  phase: string;
  durationMonths: number;
  stores: number;
  unitsPerStorePerDay: number;
  daysPerMonth: number;
  soldUnits: number;
  productionUnits: number;
  grossRevenue: number;
  cogsAfterSpoilage: number;
  grossProfit: number;
  fixedCosts: number;
  netProfit: number;
  requiredDailyCapacity: number;
  availableDailyCapacity: number;
  capacityGap: number;
  capacityStatus: "feasible" | "tight" | "blocked";
  plannedTeamSize: number;
  formatted: {
    grossRevenue: string;
    cogsAfterSpoilage: string;
    grossProfit: string;
    fixedCosts: string;
    netProfit: string;
    productionUnits: string;
  };
  note: string;
}

export interface ComputedStartupCost {
  category: string;
  low: string;
  high: string;
  pct: number;
  note: string;
  rawLow: number;
  rawHigh: number;
}

export interface ComputedFinancials {
  startupCost: {
    low: string;
    high: string;
    midpoint: string;
    usd: string;
    rawLow: number;
    rawHigh: number;
    rawMidpoint: number;
  };
  unitEconomics: {
    productionCost: string;
    wholesale: string;
    retail: string;
    consumerMeal: string;
    contributionAfterSpoilage: string;
    producerMargin: string;
    retailerMargin: string;
    rawContributionAfterSpoilage: number;
  };
  breakEven: {
    unitsPerMonth: number;
    unitsPerDay: number;
    formula: string;
  };
  payback: {
    label: string;
    month: number | null;
    cumulativeAfterPlan: string;
  };
  runway: {
    months: number;
    label: string;
  };
}

export interface SensitivityCell {
  spoilageRate: number;
  unitsPerStorePerDay: number;
  storesNeededForBreakeven: number;
  dailyUnitsNeeded: number;
  contribution: string;
}
