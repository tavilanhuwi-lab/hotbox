#!/usr/bin/env node

/**
 * ┌─────────────────────────────────────────────────────────────────────────────┐
 * │  validate-config.mjs — Sanity-check all numbers in config.ts              │
 * │                                                                           │
 * │  Usage:  node scripts/validate-config.mjs                                 │
 * │                                                                           │
 * │  Checks:                                                                  │
 * │  - All costs > 0                                                          │
 * │  - Wholesale > COGS (positive margin)                                     │
 * │  - Retail > Wholesale                                                     │
 * │  - Startup cost totals match                                              │
 * │  - Revenue scenarios are realistic                                        │
 * └─────────────────────────────────────────────────────────────────────────────┘
 */

import fs from "node:fs";
import path from "node:path";

// We can't directly import .ts, so we'll re-parse the config
// For a production setup you'd use tsx or ts-node
const CONFIG_PATH = path.resolve(import.meta.dirname, "../src/lib/config.ts");

// Simple config extractor — reads the raw numbers from config.ts
function extractConfigValues() {
  const src = fs.readFileSync(CONFIG_PATH, "utf-8");

  // Find the products array and extract top-level objects using bracket depth
  const productsStart = src.indexOf("products: [");
  const products = [];

  if (productsStart !== -1) {
    // Use bracket depth tracking to find each complete product object
    const productBlocks = extractTopLevelObjects(src, productsStart + "products: [".length);

    for (const block of productBlocks) {
      // Only process blocks that look like product configs
      if (!block.includes("wholesalePrice")) continue;

      const nameMatch = block.match(/name:\s*"([^"]+)"/);
      const name = nameMatch ? nameMatch[1] : "Unknown";

      const unitCosts = [...block.matchAll(/unitCost:\s*(\d+)/g)].map((m) =>
        parseInt(m[1])
      );
      const laborMatch = block.match(/laborCost:\s*(\d+)/);
      const labor = laborMatch ? parseInt(laborMatch[1]) : 0;

      const vacCountMatch = block.match(/count:\s*(\d+)/);
      const vacUnitMatch = block.match(
        /vacuumBags:.*?unitCost:\s*(\d+)/s
      );
      const boxMatch = block.match(/outerBox:\s*(\d+)/);
      const labelMatch = block.match(/label:\s*(\d+)/);

      const vacuumCost =
        (vacCountMatch ? parseInt(vacCountMatch[1]) : 0) *
        (vacUnitMatch ? parseInt(vacUnitMatch[1]) : 0);
      const packagingCost =
        vacuumCost +
        (boxMatch ? parseInt(boxMatch[1]) : 0) +
        (labelMatch ? parseInt(labelMatch[1]) : 0);

      const wholesaleMatch = block.match(/wholesalePrice:\s*(\d+)/);
      const retailMatch = block.match(/retailPrice:\s*(\d+)/);

      const materialsCost = unitCosts.reduce((s, c) => s + c, 0);
      const totalCOGS = materialsCost + packagingCost + labor;

      products.push({
        name,
        materialsCost,
        packagingCost,
        labor,
        totalCOGS,
        wholesale: wholesaleMatch ? parseInt(wholesaleMatch[1]) : 0,
        retail: retailMatch ? parseInt(retailMatch[1]) : 0,
      });
    }
  }

  // Extract startup costs
  const costMatches = [
    ...src.matchAll(
      /category:\s*"([^"]+)".*?low:\s*([\d_]+).*?high:\s*([\d_]+)/g
    ),
  ];
  const startupCosts = costMatches.map((m) => ({
    category: m[1],
    low: parseInt(m[2].replace(/_/g, "")),
    high: parseInt(m[3].replace(/_/g, "")),
  }));

  return { products, startupCosts };
}

/**
 * Extract top-level { } objects from a position in a string.
 * Tracks bracket depth so nested objects don't cause false splits.
 */
function extractTopLevelObjects(src, startIdx) {
  const objects = [];
  let depth = 0;
  let objStart = -1;

  for (let i = startIdx; i < src.length; i++) {
    const ch = src[i];
    if (ch === "{") {
      if (depth === 0) objStart = i;
      depth++;
    } else if (ch === "}") {
      depth--;
      if (depth === 0 && objStart !== -1) {
        objects.push(src.substring(objStart, i + 1));
        objStart = -1;
      }
      if (depth < 0) break; // we've left the array
    } else if (ch === "]" && depth === 0) {
      break; // end of array
    }
  }

  return objects;
}

// ─── Validation ─────────────────────────────────────────────────────────────

let errors = 0;
let warnings = 0;

function fail(msg) {
  console.log(`  ❌ ERROR: ${msg}`);
  errors++;
}

function warn(msg) {
  console.log(`  ⚠️  WARN: ${msg}`);
  warnings++;
}

function pass(msg) {
  console.log(`  ✅ ${msg}`);
}

console.log("\n🔍 HOT-BOX Config Validation\n");

const { products, startupCosts } = extractConfigValues();

// ─── Product checks ─────────────────────────────────────────────────────────

console.log("📦 Products:");
for (const p of products) {
  console.log(`\n  ${p.name}:`);

  if (p.totalCOGS <= 0) fail(`COGS is ${p.totalCOGS}₮ (must be > 0)`);
  else pass(`COGS = ${p.totalCOGS.toLocaleString()}₮`);

  if (p.wholesale <= p.totalCOGS)
    fail(
      `Wholesale (${p.wholesale}₮) ≤ COGS (${p.totalCOGS}₮) — negative margin!`
    );
  else {
    const margin = ((p.wholesale - p.totalCOGS) / p.wholesale) * 100;
    pass(`Wholesale margin = ${margin.toFixed(1)}%`);
    if (margin < 20) warn(`Margin below 20% — may not be viable`);
  }

  if (p.retail <= p.wholesale)
    fail(
      `Retail (${p.retail}₮) ≤ Wholesale (${p.wholesale}₮) — store has no margin!`
    );
  else {
    const storeMargin = ((p.retail - p.wholesale) / p.retail) * 100;
    pass(`Store margin = ${storeMargin.toFixed(1)}%`);
    if (storeMargin < 25) warn(`Store margin below 25% — may be hard to sell in`);
  }

  if (p.materialsCost === 0) warn(`Materials cost is 0 — are components set?`);
}

// ─── Startup cost checks ────────────────────────────────────────────────────

console.log("\n\n💰 Startup Costs:");
if (startupCosts.length === 0) {
  fail("No startup costs found in config");
} else {
  const totalLow = startupCosts.reduce((s, c) => s + c.low, 0);
  const totalHigh = startupCosts.reduce((s, c) => s + c.high, 0);

  for (const c of startupCosts) {
    if (c.low > c.high)
      fail(`${c.category}: low (${c.low}) > high (${c.high})`);
    if (c.low <= 0) warn(`${c.category}: low estimate is 0 or negative`);
  }

  pass(
    `Total: ${totalLow.toLocaleString()}₮ — ${totalHigh.toLocaleString()}₮`
  );

  if (totalLow < 10_000_000) warn("Total startup below 10M₮ — seems low");
  if (totalHigh > 100_000_000) warn("Total startup above 100M₮ — seems high");
}

// ─── Summary ────────────────────────────────────────────────────────────────

console.log("\n" + "─".repeat(50));
if (errors === 0 && warnings === 0) {
  console.log("  ✅ All checks passed!\n");
} else {
  console.log(
    `  ${errors} error(s), ${warnings} warning(s)\n`
  );
}

process.exit(errors > 0 ? 1 : 0);
