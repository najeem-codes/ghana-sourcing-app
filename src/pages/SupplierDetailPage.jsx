/**
 * SupplierDetailPage.jsx
 * Full profile for a single supplier (route: /suppliers/:id).
 * Shows verification badges, contact stats (response rate/time, min order),
 * category tags, WhatsApp and email contact buttons, and a grid of all
 * products listed under this supplier. Renders a 404 message if the
 * supplier id is not found in the data.
 */
import { useParams, Link } from 'react-router-dom';
import { ArrowLeftIcon, ExternalLinkIcon, PhoneIcon, MailIcon } from 'lucide-react';
import { suppliers } from '../data/suppliers';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { getCountryLabel } from '../utils/formatters';
import ProductCard from '../components/ProductCard';
import AddToPipelineModal from '../components/AddToPipelineModal';
import { useState } from 'react';
import './SupplierDetailPage.css';

export default function SupplierDetailPage() {
  const { id } = useParams();
  const supplier = suppliers.find((s) => s.id === id);
  const [pipelineProduct, setPipelineProduct] = useState(null);

  if (!supplier) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <p>Supplier not found.</p>
        <Link to="/suppliers" className="btn btn-primary" style={{ marginTop: '1rem' }}>← Back to Suppliers</Link>
      </div>
    );
  }

  const supplierProducts = products.filter((p) => p.supplierId === id);

  return (
    <div className="supplier-detail-page">
      <div className="container">
        <Link to="/suppliers" className="back-link">
          <ArrowLeftIcon size={16} /> Back to Suppliers
        </Link>

        <div className="supplier-detail-card">
          <div className="supplier-detail-top">
            <img src={supplier.logo} alt={supplier.name} className="supplier-detail-logo" />
            <div className="supplier-detail-info">
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                {supplier.verifiedStatus === 'gold' && <span className="badge badge-gold">⭐ Gold Verified</span>}
                {supplier.verifiedStatus === 'verified' && <span className="badge badge-blue">✓ Verified</span>}
                {supplier.acceptsTradeAssurance && <span className="badge badge-green">Trade Assurance</span>}
              </div>
              <h1>{supplier.name}</h1>
              <p className="text-muted">{getCountryLabel(supplier.country)} · {supplier.platform} · {supplier.yearsActive} years in business</p>
              <p className="supplier-detail-desc">{supplier.description}</p>
            </div>
            <div className="supplier-detail-stats">
              <div className="stat-box">
                <span>⭐ {supplier.rating}</span>
                <span>{supplier.reviewCount} reviews</span>
              </div>
              <div className="stat-box">
                <span>{supplier.responseRate}%</span>
                <span>Response rate</span>
              </div>
              <div className="stat-box">
                <span>{supplier.responseTime}</span>
                <span>Response time</span>
              </div>
              <div className="stat-box">
                <span>${supplier.minOrderValue}</span>
                <span>Min order (USD)</span>
              </div>
            </div>
          </div>

          <div className="supplier-contact-bar">
            <div className="supplier-cats">
              <strong>Categories: </strong>
              {supplier.categories.map((c) => {
                const cat = categories.find((ct) => ct.id === c);
                return cat ? <span key={c} className="badge badge-gray">{cat.icon} {cat.label}</span> : null;
              })}
            </div>
            <div className="supplier-contact-btns">
              {supplier.contact.whatsapp && (
                <a
                  href={`https://wa.me/${supplier.contact.whatsapp.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <PhoneIcon size={14} /> WhatsApp
                </a>
              )}
              {supplier.contact.email && (
                <a href={`mailto:${supplier.contact.email}`} className="btn btn-outline btn-sm">
                  <MailIcon size={14} /> Email
                </a>
              )}
            </div>
          </div>
        </div>

        {supplierProducts.length > 0 && (
          <div className="supplier-products">
            <h2>Products by {supplier.name}</h2>
            <div className="products-grid">
              {supplierProducts.map((p) => (
                <ProductCard key={p.id} product={p} onAddToPipeline={setPipelineProduct} />
              ))}
            </div>
          </div>
        )}
      </div>

      {pipelineProduct && (
        <AddToPipelineModal product={pipelineProduct} onClose={() => setPipelineProduct(null)} />
      )}
    </div>
  );
}
