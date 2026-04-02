/**
 * BrowsePage.jsx
 * Full product catalogue with filtering and sorting. All active filters are
 * stored as URL search params so results are shareable and back-navigable.
 *
 * Supported filters/sorts (all via URL params):
 *  - q          : free-text search against name, description, category
 *  - category   : product category id (matches data/categories.js)
 *  - sort       : 'default' | 'trending' | 'rating' | 'price-asc' | 'price-desc'
 *  - origin     : ISO country code e.g. 'CN'
 *  - shipping   : 'sea' | 'air'
 *  - priceMax   : local state slider (not in URL) — max unit price in USD
 *
 * Results are memoised and only recomputed when any filter value changes.
 */
import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontalIcon, SearchIcon } from 'lucide-react';
import { products } from '../data/products';
import { categories } from '../data/categories';
import ProductCard from '../components/ProductCard';
import AddToPipelineModal from '../components/AddToPipelineModal';
import './BrowsePage.css';

export default function BrowsePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [pipelineProduct, setPipelineProduct] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  const qParam = searchParams.get('q') || '';
  const categoryParam = searchParams.get('category') || 'all';
  const sortParam = searchParams.get('sort') || 'default';
  const originParam = searchParams.get('origin') || '';
  const shippingParam = searchParams.get('shipping') || '';
  const [priceMax, setPriceMax] = useState(500);

  /**
   * Updates a single URL search param, or removes it if value is falsy.
   * Preserves all other existing params.
   */
  const setParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value); else next.delete(key);
    setSearchParams(next);
  };

  const filtered = useMemo(() => {
    let list = [...products];
    if (categoryParam && categoryParam !== 'all') {
      list = list.filter((p) => p.category === categoryParam);
    }
    if (qParam) {
      const q = qParam.toLowerCase();
      list = list.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }
    if (originParam) list = list.filter((p) => p.origin === originParam);
    if (shippingParam) list = list.filter((p) => p.shippingMethods.includes(shippingParam));
    list = list.filter((p) => p.unitPrice <= priceMax);

    if (sortParam === 'price-asc') list.sort((a, b) => a.unitPrice - b.unitPrice);
    else if (sortParam === 'price-desc') list.sort((a, b) => b.unitPrice - a.unitPrice);
    else if (sortParam === 'trending') list.sort((a, b) => (b.isTrending ? 1 : 0) - (a.isTrending ? 1 : 0));
    else if (sortParam === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [categoryParam, qParam, sortParam, originParam, shippingParam, priceMax]);

  return (
    <div className="browse-page">
      <div className="container">
        {/* Top bar */}
        <div className="browse-topbar">
          <div className="browse-category-tabs">
            {categories.map((c) => (
              <button
                key={c.id}
                className={`cat-tab ${categoryParam === c.id ? 'active' : ''}`}
                onClick={() => setParam('category', c.id === 'all' ? '' : c.id)}
              >
                {c.icon} {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="browse-layout">
          {/* Sidebar filters */}
          <aside className={`browse-sidebar ${showFilters ? 'open' : ''}`}>
            <div className="filter-section">
              <h3>Search</h3>
              <div className="filter-search">
                <SearchIcon size={14} />
                <input
                  type="text"
                  defaultValue={qParam}
                  placeholder="Product name..."
                  onKeyDown={(e) => e.key === 'Enter' && setParam('q', e.target.value)}
                  onBlur={(e) => setParam('q', e.target.value)}
                />
              </div>
            </div>

            <div className="filter-section">
              <h3>Sort By</h3>
              <select value={sortParam} onChange={(e) => setParam('sort', e.target.value)}>
                <option value="default">Default</option>
                <option value="trending">Trending First</option>
                <option value="rating">Highest Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            <div className="filter-section">
              <h3>Origin Country</h3>
              {['CN', 'GH', 'IN', 'AE'].map((o) => (
                <label key={o} className="filter-radio">
                  <input
                    type="radio"
                    name="origin"
                    checked={originParam === o}
                    onChange={() => setParam('origin', originParam === o ? '' : o)}
                  />
                  {o === 'CN' ? '🇨🇳 China' : o === 'GH' ? '🇬🇭 Ghana' : o === 'IN' ? '🇮🇳 India' : '🇦🇪 UAE'}
                </label>
              ))}
              {originParam && (
                <button className="btn btn-ghost btn-sm" onClick={() => setParam('origin', '')}>Clear</button>
              )}
            </div>

            <div className="filter-section">
              <h3>Shipping Method</h3>
              {['sea', 'air'].map((s) => (
                <label key={s} className="filter-radio">
                  <input
                    type="radio"
                    name="shipping"
                    checked={shippingParam === s}
                    onChange={() => setParam('shipping', shippingParam === s ? '' : s)}
                  />
                  {s === 'air' ? '✈️ Air freight' : '🚢 Sea freight'}
                </label>
              ))}
              {shippingParam && (
                <button className="btn btn-ghost btn-sm" onClick={() => setParam('shipping', '')}>Clear</button>
              )}
            </div>

            <div className="filter-section">
              <h3>Max Price (USD)</h3>
              <input
                type="range"
                min={5}
                max={500}
                step={5}
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
              />
              <span className="filter-range-label">Up to ${priceMax}</span>
            </div>
          </aside>

          {/* Products */}
          <main className="browse-main">
            <div className="browse-results-header">
              <p>{filtered.length} product{filtered.length !== 1 ? 's' : ''} found</p>
              <button
                className="btn btn-ghost btn-sm browse-filter-toggle"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontalIcon size={14} /> Filters
              </button>
            </div>

            {filtered.length === 0 ? (
              <div className="empty-state">
                <p>🔍 No products found.</p>
                <p className="text-muted text-sm">Try adjusting your filters or search term.</p>
              </div>
            ) : (
              <div className="products-grid">
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} onAddToPipeline={setPipelineProduct} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {pipelineProduct && (
        <AddToPipelineModal product={pipelineProduct} onClose={() => setPipelineProduct(null)} />
      )}
    </div>
  );
}
