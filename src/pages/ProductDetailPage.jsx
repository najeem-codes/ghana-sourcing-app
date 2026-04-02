/**
 * ProductDetailPage.jsx
 * Full detail view for a single product (route: /products/:id).
 * Shows product image, badges, specs (MOQ, origin, lead time, weight, shipping),
 * linked supplier info with a WhatsApp contact button, and an inline landed-cost
 * mini-calculator so users can estimate profitability without leaving the page.
 * Renders a 404 message if the product id is not found in the data.
 */
import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { BookmarkIcon, PlusCircleIcon, ArrowLeftIcon, ExternalLinkIcon } from 'lucide-react';
import { products } from '../data/products';
import { suppliers } from '../data/suppliers';
import { useSaved } from '../context/SavedContext';
import { usePipeline } from '../context/PipelineContext';
import { formatUSD, getCountryLabel, getShippingLabel } from '../utils/formatters';
import { calculateLandedCost } from '../utils/calculator';
import { DEFAULT_EXCHANGE_RATE } from '../data/dutyRates';
import AddToPipelineModal from '../components/AddToPipelineModal';
import './ProductDetailPage.css';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { isSaved, toggle } = useSaved();
  const { isInPipeline } = usePipeline();
  const [showPipeline, setShowPipeline] = useState(false);

  // Mini calculator state
  const [qty, setQty] = useState(product?.moq || 10);
  const [shipping, setShipping] = useState('sea');
  const [margin, setMargin] = useState(40);
  const [xr, setXr] = useState(DEFAULT_EXCHANGE_RATE);

  if (!product) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <p>Product not found.</p>
        <Link to="/browse" className="btn btn-primary" style={{ marginTop: '1rem' }}>← Back to Browse</Link>
      </div>
    );
  }

  const supplier = suppliers.find((s) => s.id === product.supplierId);
  const saved = isSaved(product.id);
  const inPipeline = isInPipeline(product.id);

  const calc = calculateLandedCost({
    unitPriceUSD: product.unitPrice,
    quantity: qty,
    weightKgPerUnit: product.weight,
    shippingMethod: shipping,
    category: product.category,
    exchangeRate: xr,
    targetMargin: margin / 100,
  });

  const ghsFmt = (n) => `GH₵ ${n.toLocaleString('en-GH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const usdFmt = (n) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  return (
    <div className="product-detail-page">
      <div className="container">
        <Link to="/browse" className="back-link">
          <ArrowLeftIcon size={16} /> Back to Browse
        </Link>

        <div className="product-detail-layout">
          {/* Image */}
          <div className="product-detail-img-col">
            <img src={product.image} alt={product.name} className="product-detail-img" />
            <div className="product-detail-badges">
              {product.isTrending && <span className="badge badge-red">🔥 Trending</span>}
              {product.isFeatured && <span className="badge badge-gold">⭐ Featured</span>}
              {product.certifications.map((c) => (
                <span key={c} className="badge badge-blue">{c}</span>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="product-detail-info">
            <div className="product-detail-category">
              <Link to={`/browse?category=${product.category}`} className="badge badge-green">
                {product.category}
              </Link>
            </div>

            <h1 className="product-detail-name">{product.name}</h1>

            <div className="product-detail-rating">
              <span className="stars">{'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}</span>
              <span className="text-muted text-sm">{product.rating} ({product.reviewCount} reviews)</span>
            </div>

            <div className="product-detail-price">
              <span className="product-detail-price-main">{formatUSD(product.unitPrice)}</span>
              <span className="text-muted"> / unit</span>
            </div>

            <div className="product-specs">
              <div className="spec-row">
                <span>MOQ</span>
                <strong>{product.moq} {product.moqUnit}</strong>
              </div>
              <div className="spec-row">
                <span>Origin</span>
                <strong>{getCountryLabel(product.origin)}</strong>
              </div>
              <div className="spec-row">
                <span>Lead Time</span>
                <strong>{product.leadTimeDays} days</strong>
              </div>
              <div className="spec-row">
                <span>Weight</span>
                <strong>{product.weight} kg/unit</strong>
              </div>
              <div className="spec-row">
                <span>Shipping</span>
                <strong>{product.shippingMethods.map(getShippingLabel).join(', ')}</strong>
              </div>
            </div>

            <div className="product-detail-actions">
              <button
                className={`btn btn-primary ${inPipeline ? 'btn-ghost' : ''}`}
                onClick={() => setShowPipeline(true)}
              >
                <PlusCircleIcon size={16} />
                {inPipeline ? 'Already in Pipeline' : 'Add to Pipeline'}
              </button>
              <button
                className={`btn btn-outline ${saved ? 'saved' : ''}`}
                onClick={() => toggle(product.id)}
              >
                <BookmarkIcon size={16} fill={saved ? 'currentColor' : 'none'} />
                {saved ? 'Saved' : 'Save Product'}
              </button>
            </div>

            <p className="product-detail-desc">{product.description}</p>

            {supplier && (
              <div className="product-supplier-box">
                <img src={supplier.logo} alt={supplier.name} className="supplier-logo" />
                <div>
                  <Link to={`/suppliers/${supplier.id}`} className="supplier-link">
                    {supplier.name}
                  </Link>
                  <div className="text-sm text-muted">
                    {getCountryLabel(supplier.country)} · {supplier.platform} · ⭐ {supplier.rating}
                    {supplier.verifiedStatus === 'gold' && <span className="badge badge-gold" style={{ marginLeft: '0.4rem' }}>Gold Verified</span>}
                  </div>
                </div>
                <a href={`https://wa.me/${supplier.contact.whatsapp?.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                  <ExternalLinkIcon size={14} /> Contact
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Calculator */}
        <div className="mini-calc">
          <h2>📊 Landed Cost Calculator</h2>
          <p className="text-sm text-muted">Estimate your total cost to import this product to Ghana</p>

          <div className="mini-calc-inputs">
            <label>
              Quantity
              <input type="number" min={1} value={qty} onChange={(e) => setQty(Number(e.target.value))} />
            </label>
            <label>
              Shipping
              <select value={shipping} onChange={(e) => setShipping(e.target.value)}>
                <option value="sea">🚢 Sea freight</option>
                <option value="air">✈️ Air freight</option>
              </select>
            </label>
            <label>
              Target Margin %
              <input type="number" min={5} max={90} value={margin} onChange={(e) => setMargin(Number(e.target.value))} />
            </label>
            <label>
              Exchange Rate (GHS/USD)
              <input type="number" min={1} step={0.1} value={xr} onChange={(e) => setXr(Number(e.target.value))} />
            </label>
          </div>

          <div className="calc-results">
            <div className="calc-summary-cards">
              <div className="calc-card highlight">
                <div className="calc-card-label">Total Landed Cost</div>
                <div className="calc-card-value">{ghsFmt(calc.totalLandedGHS)}</div>
              </div>
              <div className="calc-card">
                <div className="calc-card-label">Cost Per Unit</div>
                <div className="calc-card-value">{ghsFmt(calc.costPerUnitGHS)}</div>
              </div>
              <div className="calc-card green">
                <div className="calc-card-label">Suggested Retail ({margin}% margin)</div>
                <div className="calc-card-value">{ghsFmt(calc.suggestedRetailGHS)}</div>
              </div>
            </div>

            <div className="calc-breakdown">
              <h3>Cost Breakdown</h3>
              <table>
                <tbody>
                  <tr><td>Product Cost ({qty} units)</td><td>{usdFmt(calc.orderSubtotalUSD)}</td></tr>
                  <tr><td>Shipping ({shipping})</td><td>{usdFmt(calc.shippingCostUSD)}</td></tr>
                  <tr><td>Insurance</td><td>{usdFmt(calc.insuranceCostUSD)}</td></tr>
                  <tr className="subtotal"><td>CIF Value</td><td>{usdFmt(calc.cifUSD)} = {ghsFmt(calc.cifGHS)}</td></tr>
                  <tr><td>Import Duty ({(calc.rates.importDuty * 100).toFixed(0)}%)</td><td>{ghsFmt(calc.importDutyGHS)}</td></tr>
                  <tr><td>VAT (15%)</td><td>{ghsFmt(calc.vatGHS)}</td></tr>
                  <tr><td>GETFUND (2.5%)</td><td>{ghsFmt(calc.getfundGHS)}</td></tr>
                  <tr><td>NHIL (2.5%)</td><td>{ghsFmt(calc.nhilGHS)}</td></tr>
                  <tr><td>ECOWAS / AU Levies</td><td>{ghsFmt(calc.ecowasGHS + calc.auGHS)}</td></tr>
                  <tr className="total"><td>Total Landed Cost</td><td>{ghsFmt(calc.totalLandedGHS)}</td></tr>
                </tbody>
              </table>
              <p className="calc-disclaimer">⚠️ Estimates only. Verify with a licensed Ghana customs broker.</p>
            </div>
          </div>
        </div>
      </div>

      {showPipeline && (
        <AddToPipelineModal product={product} onClose={() => setShowPipeline(false)} />
      )}
    </div>
  );
}
