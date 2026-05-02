/**
 * ┌─────────────────────────────────────────────────────────────────────────────┐
 * │  HOT-BOX PROJECT CONFIG — THE ONE FILE YOU EDIT                           │
 * │                                                                           │
 * │  All raw numbers, team info, timeline, and content live here.             │
 * │  Everything else (margins, totals, formatted strings) is auto-calculated. │
 * │                                                                           │
 * │  After editing, just save — the website updates automatically via HMR.    │
 * │  For bulk updates from blueprint .md files, run:                          │
 * │    node scripts/sync-blueprint.mjs                                        │
 * └─────────────────────────────────────────────────────────────────────────────┘
 */

import type { ProjectConfig } from "./types";

const config: ProjectConfig = {

  // ═══════════════════════════════════════════════════════════════════════════
  // BRAND
  // ═══════════════════════════════════════════════════════════════════════════

  brand: {
    name: "HOT-BOX",
    tagline: "Level Up Your Ramen",
    description: "Premium ramen topping kits for convenience store ramen culture. Restaurant-quality toppings, vacuum-sealed, ready in 30 seconds.",
    status: "PRE-LAUNCH",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // CURRENCY & CONVERSIONS
  // ═══════════════════════════════════════════════════════════════════════════

  currency: {
    symbol: "₮",
    code: "MNT",
    usdRate: 3400, // 1 USD = 3,400 MNT (update as needed)
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // PRODUCT CONSTANTS
  // ═══════════════════════════════════════════════════════════════════════════

  referenceProduct: 0,       // index of product shown in hero stats (Classic Box)
  avgRamenPrice: 2500,       // ₮ — average convenience store ramen price
  shelfLifeDays: 14,
  readyTimeSeconds: 30,

  // ═══════════════════════════════════════════════════════════════════════════
  // PRODUCTS — Edit costs here, margins are auto-calculated
  // ═══════════════════════════════════════════════════════════════════════════

  products: [
    {
      name: "Classic Box",
      emoji: "🥇",
      components: [
        { name: "Ajitama", description: "marinated egg, halved", qty: "1 egg", unitCost: 500 },
        { name: "Chashu", description: "braised pork belly, 2 slices ~40g", qty: "40g", unitCost: 800 },
        { name: "Green Mix", description: "scallion + nori + sesame", qty: "~15g", unitCost: 200 },
      ],
      packaging: {
        vacuumBags: { count: 3, unitCost: 150 },
        outerBox: 300,
        label: 50,
      },
      laborCost: 200,
      wholesalePrice: 4000,
      retailPrice: 6500,
      pairsWith: "Tonkotsu, Shoyu ramen",
      color: "fire",
      phase: "Launch SKU",
    },
    {
      name: "Spicy Box",
      emoji: "🌶️",
      components: [
        { name: "Spicy Ajitama", description: "gochugaru-marinated egg", qty: "1 egg", unitCost: 550 },
        { name: "Spicy ground pork", description: "seasoned minced pork", qty: "30g", unitCost: 600 },
        { name: "Chili oil packet", description: "house-made chili sesame oil", qty: "10ml", unitCost: 150 },
      ],
      packaging: {
        vacuumBags: { count: 3, unitCost: 150 },
        outerBox: 300,
        label: 50,
      },
      laborCost: 200,
      wholesalePrice: 4000,
      retailPrice: 6500,
      pairsWith: "Shin Ramyun, Buldak",
      color: "gold",
      phase: "Phase 2",
    },
    {
      name: "Light Box",
      emoji: "🥬",
      components: [
        { name: "Ajitama", description: "classic soy-mirin egg", qty: "1 egg", unitCost: 500 },
        { name: "Sweet corn", description: "corn kernels", qty: "20g", unitCost: 100 },
        { name: "Nori + sesame", description: "nori strips + toasted sesame", qty: "10g", unitCost: 200 },
      ],
      packaging: {
        vacuumBags: { count: 2, unitCost: 150 },
        outerBox: 300,
        label: 50,
      },
      laborCost: 200,
      wholesalePrice: 3500,
      retailPrice: 5500,
      pairsWith: "Miso, Veggie ramen",
      color: "steam",
      phase: "Phase 2",
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // REVENUE SCENARIOS (Base Case) — Net profit is auto-calculated
  // ═══════════════════════════════════════════════════════════════════════════

  revenueScenarios: [
    {
      name: "Pilot",
      months: "M1-2",
      stores: 5,
      unitsPerStorePerDay: 5,
      daysPerMonth: 30,
      fixedCosts: 3_000_000,
      spoilageRate: 0.10,
    },
    {
      name: "Growth",
      months: "M3-4",
      stores: 20,
      unitsPerStorePerDay: 5,
      daysPerMonth: 30,
      fixedCosts: 3_500_000,
      spoilageRate: 0.10,
    },
    {
      name: "Scale",
      months: "M5+",
      stores: 75,
      unitsPerStorePerDay: 5,
      daysPerMonth: 30,
      fixedCosts: 6_000_000,
      spoilageRate: 0.10,
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // STARTUP COSTS — Totals and percentages are auto-calculated
  // ═══════════════════════════════════════════════════════════════════════════

  startupCosts: [
    { category: "Equipment",             low: 5_730_000, high: 9_950_000 },
    { category: "Facility",              low: 3_200_000, high: 6_500_000 },
    { category: "Licensing",             low:   500_000, high: 1_300_000 },
    { category: "First Production",      low: 1_575_000, high: 2_075_000 },
    { category: "Marketing",             low:   300_000, high: 1_100_000 },
    { category: "Working Capital (3mo)", low: 12_900_000, high: 12_900_000 },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // TEAM
  // ═══════════════════════════════════════════════════════════════════════════

  team: [
    { role: "CEO / Marketing", person: "Founder", responsibility: "Strategy, content, AI-powered marketing, pitch deck", icon: "🎯" },
    { role: "Food Technologist", person: "Brother", responsibility: "Food safety, production scaling, quality control", icon: "🔬" },
    { role: "Head Chef / R&D", person: "Mom", responsibility: "Recipe development, taste standardization", icon: "👨‍🍳" },
    { role: "Chef Consultant", person: "Advisor", responsibility: "Production process, kitchen operations", icon: "📋" },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // TIMELINE
  // ═══════════════════════════════════════════════════════════════════════════

  timeline: [
    { month: "May 2026", task: "Finalize recipes, source equipment, food safety docs", status: "active" },
    { month: "Jun 2026", task: "Pilot production (50-100 units), test in 3-5 stores", status: "upcoming" },
    { month: "Jul 2026", task: "Analyze pilot data, iterate on product", status: "upcoming" },
    { month: "Aug 2026", task: "Scale launch to 20-50 stores across UB", status: "upcoming" },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // MARKETING PHASES
  // ═══════════════════════════════════════════════════════════════════════════

  marketing: [
    {
      phase: "Phase 0: Pre-Production",
      weeks: "Weeks 1-4",
      goal: "Build anticipation before product exists",
      items: ["Brand identity & visual system", "Social accounts (TikTok, Instagram)", "Teaser content — close-ups of marinating eggs, braising pork", "Web pitch deck on Vercel", "Behind-the-scenes recipe filming"],
    },
    {
      phase: "Phase 1: Pilot Launch",
      weeks: "Weeks 5-8",
      goal: "Product in 3-5 stores, gather real data",
      items: ["\"The Reveal\" — first full product shot", "In-store placement near hot water station", "Shelf talker signs", "QR code feedback surveys", "Daily sales tracking"],
    },
    {
      phase: "Phase 2: Content Blitz",
      weeks: "Weeks 6-10",
      goal: "TikTok/Reels virality — 3-5 videos/week",
      items: ["\"The Transformation\" — before/after ramen", "Convenience store mukbang", "Blind taste tests", "\"How It's Made\" — satisfying kitchen footage", "\"Chef Mom Approves\" — emotional hook"],
    },
    {
      phase: "Phase 3: Scale",
      weeks: "Weeks 10+",
      goal: "Expand store count, formalize distribution",
      items: ["Combo deal negotiations", "Micro-influencer seeding (10-20 food TikTokers)", "UGC campaign — #HotBoxMN", "Pitch to CU/GS25 central with pilot data"],
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // PROJECT DIRECTORY
  // ═══════════════════════════════════════════════════════════════════════════

  directory: [
    { title: "Pitch Deck", path: "docs/pitch-deck/", status: "Draft", icon: "📊" },
    { title: "Financial Model", path: "docs/financial-model/", status: "Draft", icon: "💰" },
    { title: "Operations", path: "docs/operations/", status: "Planning", icon: "⚙️" },
    { title: "Product Line", path: "docs/product/", status: "R&D", icon: "📦" },
    { title: "Marketing", path: "marketing/", status: "Planning", icon: "📣" },
    { title: "Research", path: "research/", status: "10 Tracks", icon: "🔍" },
    { title: "Assets", path: "assets/", status: "Not started", icon: "🎨" },
  ],
};

export default config;
