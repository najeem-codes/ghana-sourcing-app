/**
 * calculator.js
 * Core business logic for estimating the total landed cost of importing
 * a product into Ghana. Applies Ghana Customs duty rates, VAT, NHIL,
 * GETFUND, ECOWAS levy, and AU levy to the CIF value, then derives a
 * suggested retail price from the target gross margin.
 *
 * All rates are estimates based on the ECOWAS Common External Tariff (CET).
 * Always verify final figures with a licensed Ghana customs broker (CEPS).
 */
import { dutyRates, DEFAULT_EXCHANGE_RATE } from '../data/dutyRates';

/**
 * Calculates the full landed cost breakdown for an imported product.
 *
 * @param {object} params
 * @param {number} params.unitPriceUSD       - Supplier price per unit in USD
 * @param {number} params.quantity           - Number of units ordered
 * @param {number} params.weightKgPerUnit    - Weight of one unit in kilograms
 * @param {'sea'|'air'} params.shippingMethod - Freight method (affects shipping cost)
 * @param {string} params.category           - Product category key (must match dutyRates)
 * @param {number} [params.exchangeRate]     - GHS per 1 USD (default: DEFAULT_EXCHANGE_RATE)
 * @param {number} [params.targetMargin]     - Desired gross margin as a decimal e.g. 0.40
 * @param {number} [params.insuranceRate]    - Cargo insurance rate as a decimal (default: 0.005)
 * @returns {object} Full breakdown including USD costs, GHS taxes, per-unit cost, and suggested retail
 */
export function calculateLandedCost({
  unitPriceUSD,
  quantity,
  weightKgPerUnit,
  shippingMethod = 'sea',
  category,
  exchangeRate = DEFAULT_EXCHANGE_RATE,
  targetMargin = 0.4,
  insuranceRate = 0.005,
}) {
  const rates = dutyRates[category] || dutyRates.electronics;

  // 1. Order subtotal
  const orderSubtotalUSD = unitPriceUSD * quantity;

  // 2. Shipping estimate
  const totalWeightKg = weightKgPerUnit * quantity;
  let shippingCostUSD;
  if (shippingMethod === 'air') {
    shippingCostUSD = Math.max(totalWeightKg * 8, 50);
  } else {
    // sea freight
    shippingCostUSD = Math.max(totalWeightKg * 1.5, 150);
  }

  // 3. Insurance
  const insuranceCostUSD = orderSubtotalUSD * insuranceRate;

  // 4. CIF value (USD)
  const cifUSD = orderSubtotalUSD + shippingCostUSD + insuranceCostUSD;

  // 5. Convert to GHS
  const cifGHS = cifUSD * exchangeRate;

  // 6. Import duty
  const importDutyGHS = cifGHS * rates.importDuty;

  // 7. Tax base for VAT, NHIL, GETFUND = CIF + duty
  const taxBase = cifGHS + importDutyGHS;

  // 8. Levies
  const vatGHS = taxBase * rates.vat;
  const getfundGHS = taxBase * rates.getfund;
  const nhilGHS = taxBase * rates.nhil;
  const ecowasGHS = cifGHS * rates.ecowas;
  const auGHS = cifGHS * rates.au;

  // 9. Total landed cost
  const totalLandedGHS =
    cifGHS + importDutyGHS + vatGHS + getfundGHS + nhilGHS + ecowasGHS + auGHS;

  // 10. Per unit
  const costPerUnitGHS = totalLandedGHS / quantity;

  // 11. Suggested retail
  const suggestedRetailGHS = costPerUnitGHS / (1 - targetMargin);

  // 12. Effective margin check at suggested retail
  const effectiveMargin = (suggestedRetailGHS - costPerUnitGHS) / suggestedRetailGHS;

  return {
    // Inputs
    unitPriceUSD,
    quantity,
    totalWeightKg,
    shippingMethod,
    exchangeRate,
    targetMargin,

    // USD breakdown
    orderSubtotalUSD: round(orderSubtotalUSD),
    shippingCostUSD: round(shippingCostUSD),
    insuranceCostUSD: round(insuranceCostUSD),
    cifUSD: round(cifUSD),

    // GHS breakdown
    cifGHS: round(cifGHS),
    importDutyGHS: round(importDutyGHS),
    vatGHS: round(vatGHS),
    getfundGHS: round(getfundGHS),
    nhilGHS: round(nhilGHS),
    ecowasGHS: round(ecowasGHS),
    auGHS: round(auGHS),
    totalLandedGHS: round(totalLandedGHS),

    // Per unit / retail
    costPerUnitGHS: round(costPerUnitGHS),
    suggestedRetailGHS: round(suggestedRetailGHS),
    effectiveMargin: round(effectiveMargin * 100),

    // Duty rates used
    rates,
  };
}

/** Rounds a number to 2 decimal places to avoid floating-point noise in currency math. */
function round(n) {
  return Math.round(n * 100) / 100;
}
