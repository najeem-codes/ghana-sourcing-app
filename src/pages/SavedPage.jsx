/**
 * SavedPage.jsx
 * Displays all products the user has bookmarked (route: /saved).
 * Reads saved product IDs from SavedContext and cross-references them
 * against the products dataset to render the full product cards.
 * Shows an empty state with a call-to-action when nothing is saved.
 */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookmarkIcon } from 'lucide-react';
import { useSaved } from '../context/SavedContext';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import AddToPipelineModal from '../components/AddToPipelineModal';
import './SavedPage.css';

export default function SavedPage() {
  const { saved } = useSaved();
  const [pipelineProduct, setPipelineProduct] = useState(null);

  const savedProducts = products.filter((p) => saved.includes(p.id));

  return (
    <div className="saved-page">
      <div className="container">
        <div className="saved-header">
          <h1><BookmarkIcon size={22} /> Saved Products</h1>
          <p className="text-muted">{savedProducts.length} saved product{savedProducts.length !== 1 ? 's' : ''}</p>
        </div>

        {savedProducts.length === 0 ? (
          <div className="empty-saved">
            <div className="empty-saved-icon">🔖</div>
            <h2>No saved products yet</h2>
            <p className="text-muted">Browse products and click the bookmark icon to save them here for later.</p>
            <Link to="/browse" className="btn btn-primary" style={{ marginTop: '1rem' }}>Browse Products</Link>
          </div>
        ) : (
          <div className="products-grid">
            {savedProducts.map((p) => (
              <ProductCard key={p.id} product={p} onAddToPipeline={setPipelineProduct} />
            ))}
          </div>
        )}
      </div>

      {pipelineProduct && (
        <AddToPipelineModal product={pipelineProduct} onClose={() => setPipelineProduct(null)} />
      )}
    </div>
  );
}
