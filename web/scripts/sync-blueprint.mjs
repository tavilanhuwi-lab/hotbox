#!/usr/bin/env node

/**
 * ┌─────────────────────────────────────────────────────────────────────────────┐
 * │  sync-blueprint.mjs — Read blueprint .md files → update config.ts         │
 * │                                                                           │
 * │  Usage:  node scripts/sync-blueprint.mjs                                  │
 * │          node scripts/sync-blueprint.mjs --dry-run                        │
 * │          node scripts/sync-blueprint.mjs --section products               │
 * │          node scripts/sync-blueprint.mjs --section costs                  │
 * │                                                                           │
 * │  What it does:                                                            │
 * │  1. Reads markdown tables from blueprint docs                             │
 * │  2. Parses cost/price numbers from the tables                             │
 * │  3. Generates an updated config.ts (or shows diff in dry-run mode)        │
 * │                                                                           │
 * │  Sections: products, costs, team, timeline                                │
 * └─────────────────────────────────────────────────────────────────────────────┘
 */

import fs from "node:fs";
import path from "node:path";

const BLUEPRINT_ROOT = path.resolve(import.meta.dirname, "../../blueprint");
const CONFIG_PATH = path.resolve(import.meta.dirname, "../src/lib/config.ts");

const args = process.argv.slice(2);
const DRY_RUN = args.includes("--dry-run");
const SECTION_FILTER = args.includes("--section")
  ? args[args.indexOf("--section") + 1]
  : null;

// ─── Helpers ────────────────────────────────────────────────────────────────

function readMd(relativePath) {
  const full = path.join(BLUEPRINT_ROOT, relativePath);
  if (!fs.existsSync(full)) {
    console.warn(`⚠ File not found: ${relativePath}`);
    return null;
  }
  return fs.readFileSync(full, "utf-8");
}

/**
 * Parse markdown tables into arrays of objects.
 * Returns [{col1: "val1", col2: "val2"}, ...]
 */
function parseMdTables(md) {
  const tables = [];
  const lines = md.split("\n");
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    // Detect table header row (has pipes)
    if (line.startsWith("|") && line.endsWith("|")) {
      const headers = line
        .split("|")
        .map((s) => s.trim())
        .filter(Boolean);

      // Skip separator row
      if (i + 1 < lines.length && lines[i + 1].includes("---")) {
        i += 2;
        const rows = [];
        while (i < lines.length) {
          const row = lines[i].trim();
          if (!row.startsWith("|")) break;
          const cells = row
            .split("|")
            .map((s) => s.trim())
            .filter(Boolean);
          const obj = {};
          headers.forEach((h, idx) => {
            obj[h.toLowerCase().replace(/[^a-z0-9]/g, "_")] = cells[idx] || "";
          });
          rows.push(obj);
          i++;
        }
        tables.push({ headers, rows });
        continue;
      }
    }
    i++;
  }
  return tables;
}

/**
 * Extract numeric MNT value from strings like "500₮", "2,500₮", "200₮"
 */
function parseMNT(str) {
  if (!str) return null;
  const cleaned = str.replace(/[₮,\s]/g, "").replace(/\*\*/g, "");
  const num = parseFloat(cleaned);
  return isNaN(num) ? null : num;
}

// ─── Parsers per section ────────────────────────────────────────────────────

function parseProducts() {
  console.log("\n📦 Parsing products...");
  const unitEcon = readMd("docs/financial-model/unit-economics.md");
  if (!unitEcon) return null;

  const tables = parseMdTables(unitEcon);
  const results = [];

  // Find cost breakdown tables (they have Component/Qty/Cost columns)
  for (const table of tables) {
    const hasComponent = table.headers.some((h) =>
      h.toLowerCase().includes("component")
    );
    const hasCost = table.headers.some(
      (h) => h.toLowerCase().includes("cost") || h.toLowerCase().includes("total")
    );

    if (hasComponent && hasCost) {
      const components = [];
      let totalCOGS = 0;

      for (const row of table.rows) {
        const name = Object.values(row)[0] || "";
        const costStr = Object.values(row).pop() || "";
        const cost = parseMNT(costStr);

        if (name.includes("Subtotal") || name.includes("COGS")) {
          if (cost) totalCOGS = cost;
          continue;
        }
        if (name.includes("Labor")) continue;

        if (cost !== null) {
          components.push({ name: name.replace(/\*\*/g, ""), cost });
        }
      }

      results.push({ components, totalCOGS });
    }
  }

  console.log(`   Found ${results.length} product cost tables`);
  results.forEach((r, i) => {
    console.log(
      `   Product ${i + 1}: ${r.components.length} components, COGS = ${r.totalCOGS}₮`
    );
    r.components.forEach((c) => console.log(`     - ${c.name}: ${c.cost}₮`));
  });

  return results;
}

function parseStartupCosts() {
  console.log("\n💰 Parsing startup costs...");
  const md = readMd("docs/financial-model/startup-costs.md");
  if (!md) return null;

  const tables = parseMdTables(md);

  // Find the TOTAL table (has Low/High columns and category names)
  for (const table of tables) {
    const hasCategory = table.headers.some((h) =>
      h.toLowerCase().includes("category")
    );
    const hasLow = table.headers.some((h) => h.toLowerCase().includes("low"));

    if (hasCategory && hasLow) {
      const costs = [];
      for (const row of table.rows) {
        const category = (Object.values(row)[0] || "").replace(/\*\*/g, "");
        const low = parseMNT(Object.values(row)[1]);
        const high = parseMNT(Object.values(row)[2]);

        if (category.includes("TOTAL")) continue;
        if (low !== null && high !== null) {
          costs.push({ category, low, high });
        }
      }

      if (costs.length > 0) {
        console.log(`   Found ${costs.length} cost categories:`);
        costs.forEach((c) =>
          console.log(
            `     ${c.category}: ${c.low.toLocaleString()}₮ — ${c.high.toLocaleString()}₮`
          )
        );
        return costs;
      }
    }
  }

  console.log("   ⚠ No cost summary table found");
  return null;
}

function parseTeam() {
  console.log("\n👥 Parsing team...");
  const md = readMd("../README.md") || readMd("README.md");
  if (!md) return null;

  const tables = parseMdTables(md);
  for (const table of tables) {
    const hasRole = table.headers.some((h) => h.toLowerCase().includes("role"));
    const hasPerson = table.headers.some((h) =>
      h.toLowerCase().includes("person")
    );
    if (hasRole && hasPerson) {
      console.log(`   Found ${table.rows.length} team members`);
      return table.rows;
    }
  }
  return null;
}

// ─── Report ─────────────────────────────────────────────────────────────────

function generateReport(data) {
  console.log("\n" + "═".repeat(60));
  console.log("  SYNC REPORT");
  console.log("═".repeat(60));

  if (data.products) {
    console.log("\n  📦 PRODUCT COSTS (update in config.ts → products[].components[].unitCost):");
    data.products.forEach((p, i) => {
      console.log(`\n     Product ${i + 1}:`);
      p.components.forEach((c) => {
        console.log(`       ${c.name.padEnd(30)} ${c.cost.toLocaleString()}₮`);
      });
      console.log(`       ${"TOTAL COGS".padEnd(30)} ${p.totalCOGS.toLocaleString()}₮`);
    });
  }

  if (data.costs) {
    console.log("\n  💰 STARTUP COSTS (update in config.ts → startupCosts[]):");
    const totalLow = data.costs.reduce((s, c) => s + c.low, 0);
    const totalHigh = data.costs.reduce((s, c) => s + c.high, 0);
    data.costs.forEach((c) => {
      console.log(
        `       ${c.category.padEnd(25)} ${c.low.toLocaleString().padStart(12)}₮ — ${c.high.toLocaleString().padStart(12)}₮`
      );
    });
    console.log(
      `       ${"TOTAL".padEnd(25)} ${totalLow.toLocaleString().padStart(12)}₮ — ${totalHigh.toLocaleString().padStart(12)}₮`
    );
  }

  if (DRY_RUN) {
    console.log("\n  🏷️  DRY RUN — no files modified.");
    console.log("     Remove --dry-run to apply changes.\n");
  }
}

// ─── Auto-patch config.ts ───────────────────────────────────────────────────

function patchConfig(data) {
  if (DRY_RUN) return;

  let configSrc = fs.readFileSync(CONFIG_PATH, "utf-8");
  let modified = false;

  // Patch startup costs
  if (data.costs) {
    const newCosts = data.costs
      .map((c) => {
        const lowStr = c.low.toLocaleString("en-US").replace(/,/g, "_");
        const highStr = c.high.toLocaleString("en-US").replace(/,/g, "_");
        return `    { category: "${c.category}", low: ${lowStr}, high: ${highStr} },`;
      })
      .join("\n");

    const startupCostsRegex =
      /startupCosts:\s*\[[\s\S]*?\],/;
    if (startupCostsRegex.test(configSrc)) {
      configSrc = configSrc.replace(
        startupCostsRegex,
        `startupCosts: [\n${newCosts}\n  ],`
      );
      modified = true;
      console.log("\n  ✅ Patched startupCosts in config.ts");
    }
  }

  if (modified) {
    fs.writeFileSync(CONFIG_PATH, configSrc, "utf-8");
    console.log("  ✅ config.ts saved.\n");
  } else {
    console.log("\n  ℹ️  No auto-patchable changes detected.\n");
  }
}

// ─── Main ───────────────────────────────────────────────────────────────────

console.log("🔄 HOT-BOX Blueprint → Config Sync");
console.log(`   Blueprint: ${BLUEPRINT_ROOT}`);
console.log(`   Config:    ${CONFIG_PATH}`);
console.log(`   Mode:      ${DRY_RUN ? "DRY RUN" : "LIVE"}`);
if (SECTION_FILTER) console.log(`   Filter:    ${SECTION_FILTER}`);

const data = {};

if (!SECTION_FILTER || SECTION_FILTER === "products") {
  data.products = parseProducts();
}
if (!SECTION_FILTER || SECTION_FILTER === "costs") {
  data.costs = parseStartupCosts();
}
if (!SECTION_FILTER || SECTION_FILTER === "team") {
  data.team = parseTeam();
}

generateReport(data);
patchConfig(data);
