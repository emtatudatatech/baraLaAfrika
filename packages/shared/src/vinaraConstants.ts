/*
 * Vinara's plain constants: the metric keys, the gap-closing signals and the kinds of creditor.
 * No zod here (and no import of a module that builds schemas), so the web app can import these
 * values without pulling the schema library into its bundles (scripts/sharedModules.test.ts).
 */

/** The ranked metrics, in display order. */
export const VINARA_METRICS = [
  'population',
  'land_area',
  'gdp_usd',
  'gdp_ppp',
  'gdp_per_capita_ppp',
  'gdp_growth',
  'inflation',
  'government_debt',
  'gni_usd',
  'currency_performance',
  'currency_stability',
  'military_usd',
  'hdi',
] as const;
export type VinaraMetricKey = (typeof VINARA_METRICS)[number];

export const VINARA_SIGNALS = ['gap_closing', 'lead_holding', 'not_enough_data'] as const;
export type VinaraSignal = (typeof VINARA_SIGNALS)[number];

/** Who a public external debt is owed to (the World Bank's International Debt Statistics). */
export const CREDITOR_KINDS = [
  'multilateral',
  'bilateral',
  'bondholders',
  'commercial_banks',
  'other_private',
] as const;
