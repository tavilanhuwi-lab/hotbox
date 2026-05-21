/**
 * Re-export layer — backwards compatible with all existing component imports.
 *
 * Components import from here: `import { PRODUCTS, FINANCIALS } from "@/lib/data"`
 * But all values are computed from config.ts → computed.ts
 *
 * ┌──────────┐     ┌──────────────┐     ┌──────────────┐     ┌────────────┐
 * │ config.ts│────▶│ computed.ts   │────▶│  data.ts     │────▶│ Components │
 * │ (edit)   │     │ (auto-calc)  │     │ (re-export)  │     │ (display)  │
 * └──────────┘     └──────────────┘     └──────────────┘     └────────────┘
 */

export {
  BRAND,
  BUYER,
  FINANCIALS,
  LAUNCH_STAGES,
  MARKETING_PHASES,
  MARKET_PROOF,
  PILOT_GATES,
  PRODUCTS,
  PRODUCTION_CAPACITY,
  REFERENCE_PRODUCT,
  REQUIREMENT_GROUPS,
  RESEARCH_GAPS,
  REVENUE_PHASES,
  SENSITIVITY,
  SOURCE_NOTES,
  STARTUP_COSTS,
  SUPPLIER_NEEDS,
  TARGET_SHELF_LIFE_DAYS,
  TEAM,
  READY_TIME_SECONDS,
  WORKFLOW,
} from "./computed";

// Re-export config for direct access if needed
export { default as config } from "./config";
