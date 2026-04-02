import { Link } from 'react-router-dom';
import { BookmarkIcon, PlusCircleIcon } from 'lucide-react';
import { useSaved } from '../context/SavedContext';
import { usePipeline } from '../context/PipelineContext';
import { formatUSD, getCountryLabel } from '../utils/formatters';
import { suppliers } from '../data/suppliers';
import './ProductCard.css';

export default function ProductCard({ product, onAddToPipeline }) {
  const { isSaved, toggle } = useSaved();
  const { isInPipeline } = usePipeline();
  const saved = isSaved(product.id);
  const inPipeline = isInPipeline(product.id);
  const supplier = suppliers.find((s) => s.id === product.supplierId);

  return (
    <div className="product-card fade-in">
      <Link to={`/products/${product.id}`} className="product-card-img-link">
        <img src={product.image} alt={product.name} className="product-card-img" />
        {product.isTrending && <span className="badge badge-red product-card-trending">🔥 Trending</span>}
        {product.isFeatured && !product.isTrending && <span className="badge badge-gold product-card-trending">⭐ Featured</span>}
      </Link>

      <div className="product-card-body">
        <div className="product-card-meta">
          <span className="text-xs text-muted">{getCountryLabel(product.origin)}</span>
          <div className="stars">
            {'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}
            <span className="text-muted text-xs"> ({product.reviewCount})</span>
          </div>
        </div>

        <Link to={`/products/${product.id}`}>
          <h3 className="product-card-name">{product.name}</h3>
        </Link>

        {supplier && (
          <Link to={`/suppliers/${supplier.id}`} className="product-card-supplier">
            {supplier.name}
          </Link>
        )}

        <div className="product-card-price">
          <span className="product-card-price-main">{formatUSD(product.unitPrice)}</span>
          <span className="text-xs text-muted">/unit · MOQ: {product.moq} {product.moqUnit}</span>
        </div>

        <div className="product-card-actions">
          <button
            className={`btn btn-sm ${inPipeline ? 'btn-ghost' : 'btn-primary'}`}
            onClick={() => onAddToPipeline?.(product)}
            title={inPipeline ? 'Already in pipeline' : 'Add to sourcing pipeline'}
          >
            <PlusCircleIcon size={14} />
            {inPipeline ? 'In Pipeline' : 'Add to Pipeline'}
          </button>
          <button
            className={`btn btn-sm btn-ghost product-card-bookmark ${saved ? 'saved' : ''}`}
            onClick={() => toggle(product.id)}
            title={saved ? 'Remove bookmark' : 'Save product'}
          >
            <BookmarkIcon size={15} fill={saved ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>
    </div>
  );
}
