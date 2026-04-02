/**
 * formatters.js
 * Display-formatting helpers used across the app for currencies,
 * country names, and shipping method labels.
 */

/**
 * Formats a number as Ghanaian Cedi (GHS) currency string.
 * e.g. 1234.5 → "GH₵1,234.50"
 * @param {number} amount
 * @returns {string}
 */
export function formatGHS(amount) {
  return new Intl.NumberFormat('en-GH', {
    style: 'currency',
    currency: 'GHS',
    minimumFractionDigits: 2,
  }).format(amount);
}

/**
 * Formats a number as US Dollar (USD) currency string.
 * e.g. 99.9 → "$99.90"
 * @param {number} amount
 * @returns {string}
 */
export function formatUSD(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

/** Maps ISO 3166-1 alpha-2 country codes to emoji + readable names. */
export const countryNames = {
  CN: '🇨🇳 China',
  GH: '🇬🇭 Ghana',
  IN: '🇮🇳 India',
  AE: '🇦🇪 UAE',
  US: '🇺🇸 USA',
  TR: '🇹🇷 Turkey',
};

/**
 * Returns the emoji + name label for a country code, or the raw code as fallback.
 * @param {string} code - ISO country code e.g. "CN"
 * @returns {string} e.g. "🇨🇳 China"
 */
export function getCountryLabel(code) {
  return countryNames[code] || code;
}

/**
 * Returns a human-readable label for a shipping method identifier.
 * @param {'air'|'sea'} method
 * @returns {string} e.g. "✈️ Air" or "🚢 Sea"
 */
export function getShippingLabel(method) {
  return method === 'air' ? '✈️ Air' : '🚢 Sea';
}
