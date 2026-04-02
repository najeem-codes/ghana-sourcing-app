/**
 * CalculatorPage.jsx
 * Standalone Ghana Import Cost Calculator (route: /calculator).
 * Takes user inputs (unit price, quantity, weight, category, shipping method,
 * exchange rate, target margin) and calls calculateLandedCost() to produce a
 * live breakdown of all Ghana import taxes and levies, the total landed cost,
 * cost per unit in GHS, and a suggested retail price at the chosen margin.
 * Results update in real time as inputs change — no submit button needed.
 */
import { useState } from 'react';
import { categories } from '../data/categories';
import { DEFAULT_EXCHANGE_RATE } from '../data/dutyRates';
import { calculateLandedCost } from '../utils/calculator';
import './CalculatorPage.css';

const ghsFmt = (n) => `GH₵ ${n.toLocaleString('en-GH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const usdFmt = (n) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const pct = (r) => `${(r * 100).toFixed(1)}%`;

export default function CalculatorPage() {
  const [form, setForm] = useState({
    unitPriceUSD: 20,
    quantity: 50,
    weightKg: 1,
    shippingMethod: 'sea',
    category: 'electronics',
    exchangeRate: DEFAULT_EXCHANGE_RATE,
    targetMargin: 40,
  });

  const set = (k, v) => setForm((prev) => ({ ...prev, [k]: v }));

  const result = calculateLandedCost({
    unitPriceUSD: form.unitPriceUSD,
    quantity: form.quantity,
    weightKgPerUnit: form.weightKg,
    shippingMethod: form.shippingMethod,
    category: form.category,
    exchangeRate: form.exchangeRate,
    targetMargin: form.targetMargin / 100,
  });

  return (
    <div className="calc-page">
      <div className="container">
        <div className="calc-page-header">
          <h1>🧮 Ghana Import Cost Calculator</h1>
          <p className="text-muted">
            Estimate your total landed cost including Ghana import duties, VAT, NHIL, GETFUND and ECOWAS levies.
          </p>
        </div>

        <div className="calc-page-layout">
          {/* Inputs */}
          <div className="calc-inputs-card">
            <h2>Product Details</h2>
            <div className="calc-input-group">
              <label>
                Unit Price (USD)
                <input
                  type="number"
                  min={0.01}
                  step={0.01}
                  value={form.unitPriceUSD}
                  onChange={(e) => set('unitPriceUSD', parseFloat(e.target.value) || 0)}
                />
              </label>
              <label>
                Quantity (units)
                <input
                  type="number"
                  min={1}
                  value={form.quantity}
                  onChange={(e) => set('quantity', parseInt(e.target.value) || 1)}
                />
              </label>
              <label>
                Weight per unit (kg)
                <input
                  type="number"
                  min={0.01}
                  step={0.01}
                  value={form.weightKg}
                  onChange={(e) => set('weightKg', parseFloat(e.target.value) || 0.1)}
                />
              </label>
              <label>
                Product Category
                <select value={form.category} onChange={(e) => set('category', e.target.value)}>
                  {categories.filter((c) => c.id !== 'all').map((c) => (
                    <option key={c.id} value={c.id}>{c.icon} {c.label}</option>
                  ))}
                </select>
              </label>
              <label>
                Shipping Method
                <select value={form.shippingMethod} onChange={(e) => set('shippingMethod', e.target.value)}>
                  <option value="sea">🚢 Sea Freight (~$1.50/kg, min $150)</option>
                  <option value="air">✈️ Air Freight (~$8/kg, min $50)</option>
                </select>
              </label>
              <label>
                Exchange Rate (GHS per USD)
                <input
                  type="number"
                  min={1}
                  step={0.1}
                  value={form.exchangeRate}
                  onChange={(e) => set('exchangeRate', parseFloat(e.target.value) || DEFAULT_EXCHANGE_RATE)}
                />
              </label>
              <label>
                Target Gross Margin (%)
                <div className="range-with-val">
                  <input
                    type="range"
                    min={5}
                    max={80}
                    step={5}
                    value={form.targetMargin}
                    onChange={(e) => set('targetMargin', Number(e.target.value))}
                  />
                  <span className="range-val">{form.targetMargin}%</span>
                </div>
              </label>
            </div>
          </div>

          {/* Results */}
          <div className="calc-results-col">
            <div className="calc-hero-cards">
              <div className="calc-hero-card accent">
                <div className="calc-hero-label">Total Landed Cost</div>
                <div className="calc-hero-value">{ghsFmt(result.totalLandedGHS)}</div>
                <div className="calc-hero-sub">{usdFmt(result.cifUSD)} CIF + taxes</div>
              </div>
              <div className="calc-hero-card primary">
                <div className="calc-hero-label">Cost Per Unit</div>
                <div className="calc-hero-value">{ghsFmt(result.costPerUnitGHS)}</div>
                <div className="calc-hero-sub">after all duties & levies</div>
              </div>
              <div className="calc-hero-card green">
                <div className="calc-hero-label">Suggested Retail Price</div>
                <div className="calc-hero-value">{ghsFmt(result.suggestedRetailGHS)}</div>
                <div className="calc-hero-sub">at {form.targetMargin}% margin</div>
              </div>
            </div>

            <div className="calc-full-breakdown">
              <h3>Full Cost Breakdown</h3>
              <div className="breakdown-section">
                <div className="breakdown-title">Procurement & Logistics (USD)</div>
                <div className="breakdown-row"><span>Product cost ({form.quantity} × ${form.unitPriceUSD})</span><span>{usdFmt(result.orderSubtotalUSD)}</span></div>
                <div className="breakdown-row"><span>Shipping ({form.shippingMethod} · {result.totalWeightKg.toFixed(1)}kg)</span><span>{usdFmt(result.shippingCostUSD)}</span></div>
                <div className="breakdown-row"><span>Insurance (0.5%)</span><span>{usdFmt(result.insuranceCostUSD)}</span></div>
                <div className="breakdown-row total"><span>CIF Value</span><span>{usdFmt(result.cifUSD)}</span></div>
              </div>

              <div className="breakdown-section">
                <div className="breakdown-title">Ghana Import Taxes (GHS @ {form.exchangeRate})</div>
                <div className="breakdown-row"><span>CIF converted</span><span>{ghsFmt(result.cifGHS)}</span></div>
                <div className="breakdown-row"><span>Import Duty ({pct(result.rates.importDuty)} — {result.rates.label})</span><span>{ghsFmt(result.importDutyGHS)}</span></div>
                <div className="breakdown-row"><span>VAT ({pct(result.rates.vat)})</span><span>{ghsFmt(result.vatGHS)}</span></div>
                <div className="breakdown-row"><span>GETFUND Levy ({pct(result.rates.getfund)})</span><span>{ghsFmt(result.getfundGHS)}</span></div>
                <div className="breakdown-row"><span>NHIL ({pct(result.rates.nhil)})</span><span>{ghsFmt(result.nhilGHS)}</span></div>
                <div className="breakdown-row"><span>ECOWAS Levy (0.5%)</span><span>{ghsFmt(result.ecowasGHS)}</span></div>
                <div className="breakdown-row"><span>AU Levy (0.2%)</span><span>{ghsFmt(result.auGHS)}</span></div>
              </div>

              <div className="breakdown-section">
                <div className="breakdown-row grand-total"><span>TOTAL LANDED COST</span><span>{ghsFmt(result.totalLandedGHS)}</span></div>
                <div className="breakdown-row"><span>Cost per unit</span><span>{ghsFmt(result.costPerUnitGHS)}</span></div>
                <div className="breakdown-row"><span>Suggested retail ({form.targetMargin}% margin)</span><span>{ghsFmt(result.suggestedRetailGHS)}</span></div>
              </div>

              <div className="breakdown-disclaimer">
                ⚠️ These are <strong>estimates only</strong>. Actual duties depend on HS code classification, declared value, and CEPS valuation. Always verify with a licensed Ghana customs broker.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
