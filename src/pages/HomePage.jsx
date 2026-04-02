/**
 * HomePage.jsx
 * Landing page for GhanaSource. Contains:
 *  - Hero section with a search bar that redirects to /browse
 *  - Feature highlight cards linking to the main sections of the app
 *  - Category chips for quick-filtered browsing
 *  - Trending products grid (up to 6 items flagged isTrending)
 *  - Featured picks grid (up to 4 items flagged isFeatured)
 *  - CTA banner driving users to the cost calculator
 * The AddToPipelineModal is conditionally rendered when the user clicks
 * "Add to Pipeline" on any product card.
 */
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { SearchIcon, TrendingUpIcon, PackageIcon, CalculatorIcon } from 'lucide-react';
import { categories } from '../data/categories';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import AddToPipelineModal from '../components/AddToPipelineModal';
import './HomePage.css';

export default function HomePage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [pipelineProduct, setPipelineProduct] = useState(null);

  const trending = products.filter((p) => p.isTrending).slice(0, 6);
  const featured = products.filter((p) => p.isFeatured).slice(0, 4);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/browse?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-badge">🇬🇭 Ghana's #1 Product Sourcing Platform</div>
          <h1>Find Products to Sell in Ghana</h1>
          <p className="hero-subtitle">
            Discover suppliers from China, India, UAE and local Ghana markets.
            Calculate landed costs, track your sourcing pipeline, and grow your business.
          </p>
          <form className="hero-search" onSubmit={handleSearch}>
            <SearchIcon size={18} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products (e.g. LED lights, rice, car parts...)"
            />
            <button type="submit" className="btn btn-primary">Search</button>
          </form>
          <div className="hero-stats">
            <div className="hero-stat"><span>30+</span> Products</div>
            <div className="hero-stat"><span>10</span> Suppliers</div>
            <div className="hero-stat"><span>8</span> Categories</div>
            <div className="hero-stat"><span>GHS</span> Cost Calculator</div>
          </div>
        </div>
      </section>

      {/* Feature cards */}
      <section className="container home-section">
        <div className="features-grid">
          <Link to="/browse" className="feature-card">
            <div className="feature-icon" style={{ background: '#e8f5ef' }}>🛍️</div>
            <h3>Browse Products</h3>
            <p>30+ products across 8 categories. Filter by origin, MOQ, price.</p>
          </Link>
          <Link to="/suppliers" className="feature-card">
            <div className="feature-icon" style={{ background: '#fef3c7' }}>🏭</div>
            <h3>Find Suppliers</h3>
            <p>Verified suppliers from China, India, UAE and local Ghana sources.</p>
          </Link>
          <Link to="/calculator" className="feature-card">
            <div className="feature-icon" style={{ background: '#ede9fe' }}>🧮</div>
            <h3>Cost Calculator</h3>
            <p>Estimate landed cost with Ghana import duties, VAT, NHIL and levies.</p>
          </Link>
          <Link to="/pipeline" className="feature-card">
            <div className="feature-icon" style={{ background: '#dbeafe' }}>📦</div>
            <h3>Sourcing Pipeline</h3>
            <p>Track products from research through to arrival in Ghana.</p>
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="container home-section">
        <h2 className="section-title">Browse by Category</h2>
        <div className="categories-grid">
          {categories.filter((c) => c.id !== 'all').map((cat) => (
            <Link
              key={cat.id}
              to={`/browse?category=${cat.id}`}
              className="category-chip"
            >
              <span className="category-chip-icon">{cat.icon}</span>
              <span>{cat.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="container home-section">
        <div className="section-header">
          <h2 className="section-title"><TrendingUpIcon size={20} /> Trending Products</h2>
          <Link to="/browse?sort=trending" className="btn btn-outline btn-sm">View All</Link>
        </div>
        <div className="products-grid">
          {trending.map((p) => (
            <ProductCard key={p.id} product={p} onAddToPipeline={setPipelineProduct} />
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="container home-section">
        <div className="section-header">
          <h2 className="section-title">⭐ Featured Picks</h2>
          <Link to="/browse" className="btn btn-outline btn-sm">Browse All</Link>
        </div>
        <div className="products-grid">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} onAddToPipeline={setPipelineProduct} />
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="container home-section">
        <div className="cta-banner">
          <div className="cta-content">
            <h2>Ready to start sourcing?</h2>
            <p>Use the price calculator to estimate your profit before ordering.</p>
          </div>
          <Link to="/calculator" className="btn btn-primary btn-lg">
            <CalculatorIcon size={18} /> Open Calculator
          </Link>
        </div>
      </section>

      {pipelineProduct && (
        <AddToPipelineModal product={pipelineProduct} onClose={() => setPipelineProduct(null)} />
      )}
    </div>
  );
}
