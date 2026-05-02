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
  PRODUCTS,
  REVENUE_PHASES,
  STARTUP_COSTS,
  FINANCIALS,
  BRAND,
  TIMELINE,
  TEAM,
  MARKETING_PHASES,
  DIRECTORY_SECTIONS,
  SHELF_LIFE_DAYS,
  READY_TIME_SECONDS,
} from "./computed";

// Re-export config for direct access if needed
export { default as config } from "./config";
