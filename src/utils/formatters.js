export function formatGHS(amount) {
  return new Intl.NumberFormat('en-GH', {
    style: 'currency',
    currency: 'GHS',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatUSD(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

export const countryNames = {
  CN: '🇨🇳 China',
  GH: '🇬🇭 Ghana',
  IN: '🇮🇳 India',
  AE: '🇦🇪 UAE',
  US: '🇺🇸 USA',
  TR: '🇹🇷 Turkey',
};

export function getCountryLabel(code) {
  return countryNames[code] || code;
}

export function getShippingLabel(method) {
  return method === 'air' ? '✈️ Air' : '🚢 Sea';
}
