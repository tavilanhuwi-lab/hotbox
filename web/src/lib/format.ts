/**
 * Formatting utilities for MNT currency, percentages, and display values.
 * Used by computed.ts to transform raw numbers into display strings.
 */

/**
 * Format a number as MNT currency.
 * Examples:
 *   formatMNT(2500)       → "2,500₮"
 *   formatMNT(12900000)   → "12.9M₮"
 *   formatMNT(-2062500)   → "(2.06M₮)"
 *   formatMNT(250000)     → "250K₮"
 */
export function formatMNT(value: number, opts?: { compact?: boolean; forceSign?: boolean }): string {
  const compact = opts?.compact ?? true;
  const abs = Math.abs(value);
  const neg = value < 0;

  let formatted: string;

  if (compact && abs >= 1_000_000) {
    const m = abs / 1_000_000;
    formatted = `${Number(m.toFixed(2))}M₮`;
  } else if (compact && abs >= 100_000) {
    const k = abs / 1_000;
    formatted = `${Number(k.toFixed(0))}K₮`;
  } else {
    formatted = `${abs.toLocaleString("en-US")}₮`;
  }

  if (neg) {
    return `(${formatted})`;
  }
  if (opts?.forceSign && value > 0) {
    return `+${formatted}`;
  }
  return formatted;
}

/**
 * Format as USD range.
 * Example: formatUSDRange(24200000, 33800000, 3400) → "$7,118 - $9,941"
 */
export function formatUSDRange(lowMNT: number, highMNT: number, usdRate: number): string {
  const lowUSD = Math.round(lowMNT / usdRate);
  const highUSD = Math.round(highMNT / usdRate);
  return `$${lowUSD.toLocaleString("en-US")} - $${highUSD.toLocaleString("en-US")}`;
}

/**
 * Format a decimal as percentage.
 * Example: formatPct(0.375) → "37.5%"
 */
export function formatPct(value: number, decimals = 1): string {
  return `${(value * 100).toFixed(decimals)}%`;
}

/**
 * Format a consumer meal total.
 * Example: formatMeal(2500, 6500) → "~9,000₮"
 */
export function formatMeal(ramenPrice: number, hotboxRetail: number): string {
  const total = ramenPrice + hotboxRetail;
  // Round to nearest 500 for cleaner display
  const rounded = Math.round(total / 500) * 500;
  return `~${rounded.toLocaleString("en-US")}₮`;
}
