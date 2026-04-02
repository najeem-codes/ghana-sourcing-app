/**
 * SuppliersPage.jsx
 * Searchable and filterable directory of all suppliers (route: /suppliers).
 * Supports filtering by name/city text search, product category, and country.
 * Results are sorted by rating descending and memoised for performance.
 */
import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SearchIcon, StarIcon, ExternalLinkIcon } from 'lucide-react';
import { suppliers } from '../data/suppliers';
import { getCountryLabel } from '../utils/formatters';
import { categories } from '../data/categories';
import './SuppliersPage.css';

export default function SuppliersPage() {
  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [countryFilter, setCountryFilter] = useState('');

  const filtered = useMemo(() => {
    let list = [...suppliers];
    if (catFilter !== 'all') list = list.filter((s) => s.categories.includes(catFilter));
    if (countryFilter) list = list.filter((s) => s.country === countryFilter);
    if (query) {
      const q = query.toLowerCase();
      list = list.filter((s) => s.name.toLowerCase().includes(q) || s.city.toLowerCase().includes(q));
    }
    return list.sort((a, b) => b.rating - a.rating);
  }, [query, catFilter, countryFilter]);

  return (
    <div className="suppliers-page">
      <div className="container">
        <div className="suppliers-header">
          <div>
            <h1>Supplier Directory</h1>
            <p className="text-muted">Verified suppliers from China, India, UAE and Ghana</p>
          </div>
        </div>

        <div className="suppliers-filters">
          <div className="filter-search" style={{ flex: 1 }}>
            <SearchIcon size={14} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search suppliers..."
            />
          </div>
          <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)}>
            <option value="all">All Categories</option>
            {categories.filter((c) => c.id !== 'all').map((c) => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
          <select value={countryFilter} onChange={(e) => setCountryFilter(e.target.value)}>
            <option value="">All Countries</option>
            <option value="CN">🇨🇳 China</option>
            <option value="GH">🇬🇭 Ghana</option>
            <option value="IN">🇮🇳 India</option>
            <option value="AE">🇦🇪 UAE</option>
          </select>
        </div>

        <p className="text-sm text-muted" style={{ marginBottom: '1rem' }}>{filtered.length} supplier{filtered.length !== 1 ? 's' : ''}</p>

        <div className="suppliers-grid">
          {filtered.map((s) => (
            <Link key={s.id} to={`/suppliers/${s.id}`} className="supplier-card">
              <div className="supplier-card-top">
                <img src={s.logo} alt={s.name} className="supplier-card-logo" />
                <div className="supplier-card-info">
                  <h3>{s.name}</h3>
                  <p className="text-sm text-muted">{getCountryLabel(s.country)} · {s.platform}</p>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginTop: '0.25rem' }}>
                    {s.verifiedStatus === 'gold' && <span className="badge badge-gold">Gold</span>}
                    {s.verifiedStatus === 'verified' && <span className="badge badge-blue">Verified</span>}
                    {s.acceptsTradeAssurance && <span className="badge badge-green">Trade Assurance</span>}
                  </div>
                </div>
                <div className="supplier-card-rating">
                  <span className="stars">⭐</span>
                  <span className="font-bold">{s.rating}</span>
                  <span className="text-xs text-muted">({s.reviewCount})</span>
                </div>
              </div>

              <p className="supplier-card-desc">{s.description}</p>

              <div className="supplier-card-stats">
                <div className="stat">
                  <span>{s.yearsActive}yrs</span>
                  <span>Experience</span>
                </div>
                <div className="stat">
                  <span>{s.responseRate}%</span>
                  <span>Response</span>
                </div>
                <div className="stat">
                  <span>${s.minOrderValue}</span>
                  <span>Min Order</span>
                </div>
              </div>

              <div className="supplier-card-categories">
                {s.categories.map((c) => {
                  const cat = categories.find((cat) => cat.id === c);
                  return cat ? <span key={c} className="badge badge-gray">{cat.icon} {cat.label}</span> : null;
                })}
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="empty-state">
            <p>No suppliers found. Try adjusting filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
