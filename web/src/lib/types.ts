// ─── Raw Config Types (what you edit) ───────────────────────────────────────

export interface ProductComponent {
  name: string;
  description: string;
  qty: string;
  unitCost: number; // ₮
}

export interface ProductConfig {
  name: string;
  emoji: string;
  components: ProductComponent[];
  packaging: {
    vacuumBags: { count: number; unitCost: number };
    outerBox: number;
    label: number;
  };
  laborCost: number;
  wholesalePrice: number;
  retailPrice: number;
  pairsWith: string;
  color: "fire" | "gold" | "steam";
  phase: "Launch SKU" | "Phase 2" | "Phase 3" | "Future";
}

export interface RevenueScenario {
  name: string;
  months: string;
  stores: number;
  unitsPerStorePerDay: number;
  daysPerMonth: number;
  fixedCosts: number;
  spoilageRate: number; // e.g. 0.10 = 10%
}

export interface StartupCostItem {
  category: string;
  low: number;  // ₮
  high: number; // ₮
}

export interface TeamMember {
  role: string;
  person: string;
  responsibility: string;
  icon: string;
}

export interface TimelineItem {
  month: string;
  task: string;
  status: "completed" | "active" | "upcoming";
}

export interface MarketingPhase {
  phase: string;
  weeks: string;
  goal: string;
  items: string[];
}

export interface DirectoryEntry {
  title: string;
  path: string;
  status: string;
  icon: string;
}

export interface ProjectConfig {
  brand: {
    name: string;
    tagline: string;
    description: string;
    status: string;
  };
  currency: {
    symbol: string;
    code: string;
    usdRate: number; // 1 USD = X MNT
  };
  products: ProductConfig[];
  referenceProduct: number; // index — which product to show in hero stats
  avgRamenPrice: number; // ₮ — for "full meal" calculation
  shelfLifeDays: number;
  readyTimeSeconds: number;
  revenueScenarios: RevenueScenario[];
  startupCosts: StartupCostItem[];
  team: TeamMember[];
  timeline: TimelineItem[];
  marketing: MarketingPhase[];
  directory: DirectoryEntry[];
}

// ─── Computed Types (what components consume) ───────────────────────────────

export interface ComputedProduct {
  name: string;
  emoji: string;
  contents: string[];
  pairs: string;
  price: string;        // formatted retail
  cogs: string;         // formatted COGS
  margin: string;       // formatted wholesale margin %
  color: "fire" | "gold" | "steam";
  phase: string;
  // raw numbers for any custom usage
  raw: {
    materialsCost: number;
    packagingCost: number;
    laborCost: number;
    totalCOGS: number;
    wholesalePrice: number;
    retailPrice: number;
    wholesaleMargin: number;
    retailMargin: number;
  };
}

export interface ComputedRevenuePhase {
  phase: string;
  months: string;
  stores: number;
  unitsDay: number;
  monthlyUnits: number;
  grossRevenue: number;
  cogs: number;
  grossProfit: number;
  fixedCosts: number;
  netProfit: number;
  monthlyNet: string;   // formatted
  status: "loss" | "breakeven" | "profit";
}

export interface ComputedStartupCost {
  category: string;
  low: string;   // formatted
  high: string;  // formatted
  pct: number;   // % of total
  rawLow: number;
  rawHigh: number;
}

export interface ComputedFinancials {
  startupCost: { low: string; high: string; usd: string; rawLow: number; rawHigh: number };
  unitEconomics: {
    productionCost: string;
    wholesale: string;
    retail: string;
    grossMargin: string;
    consumerMeal: string;
  };
  breakeven: string;
  breakevenUnitsPerMonth: number;
  year1Revenue: string;
}
