/**
 * PipelinePage.jsx
 * Kanban-style sourcing pipeline board (route: /pipeline).
 * Renders a column for each PIPELINE_STAGE (Researching → Sampling →
 * Negotiating → Ordered → Shipped → Arrived). Users can move items
 * forward/backward between stages or delete them. Pipeline items link
 * back to their product detail pages. Shows an empty state with a
 * browse CTA when no items exist.
 */
import { Link } from 'react-router-dom';
import { PackageIcon, Trash2Icon, ArrowRightIcon, ArrowLeftIcon } from 'lucide-react';
import { usePipeline, PIPELINE_STAGES } from '../context/PipelineContext';
import { products } from '../data/products';
import { formatUSD } from '../utils/formatters';
import './PipelinePage.css';

export default function PipelinePage() {
  const { items, moveStage, removeItem } = usePipeline();

  /** Looks up the full product object for a pipeline item by its productId. */
  const getProduct = (productId) => products.find((p) => p.id === productId);

  /** Returns all pipeline items currently in a given stage. */
  const stageItems = (stageId) => items.filter((i) => i.stage === stageId);

  /** Returns the numeric index of a stage in PIPELINE_STAGES (used for prev/next navigation). */
  const stageIndex = (stageId) => PIPELINE_STAGES.findIndex((s) => s.id === stageId);

  return (
    <div className="pipeline-page">
      <div className="container">
        <div className="pipeline-header">
          <h1><PackageIcon size={22} /> Sourcing Pipeline</h1>
          <p className="text-muted">Track your products from research through to arrival in Ghana</p>
        </div>

        {items.length === 0 ? (
          <div className="empty-pipeline">
            <div className="empty-pipeline-icon">📦</div>
            <h2>Your pipeline is empty</h2>
            <p className="text-muted">Browse products and click "Add to Pipeline" to start tracking your sourcing journey.</p>
            <Link to="/browse" className="btn btn-primary" style={{ marginTop: '1rem' }}>Browse Products</Link>
          </div>
        ) : (
          <div className="pipeline-board">
            {PIPELINE_STAGES.map((stage) => {
              const stageItemsList = stageItems(stage.id);
              return (
                <div key={stage.id} className="pipeline-col">
                  <div className="pipeline-col-header" style={{ borderColor: stage.color }}>
                    <span className="pipeline-col-title" style={{ color: stage.color }}>{stage.label}</span>
                    <span className="pipeline-col-count">{stageItemsList.length}</span>
                  </div>

                  <div className="pipeline-cards">
                    {stageItemsList.map((item) => {
                      const product = getProduct(item.productId);
                      const idx = stageIndex(stage.id);
                      const canPrev = idx > 0;
                      const canNext = idx < PIPELINE_STAGES.length - 1;

                      return (
                        <div key={item.id} className="pipeline-card">
                          {product && (
                            <Link to={`/products/${product.id}`} className="pipeline-card-img-link">
                              <img src={product.image} alt={product.name} />
                            </Link>
                          )}
                          <div className="pipeline-card-body">
                            <Link to={`/products/${item.productId}`} className="pipeline-card-name">
                              {item.productName}
                            </Link>
                            <div className="pipeline-card-meta">
                              <span>Qty: <strong>{item.quantity}</strong></span>
                              {product && <span>{formatUSD(product.unitPrice * item.quantity)}</span>}
                            </div>
                            {item.notes && <p className="pipeline-card-notes">{item.notes}</p>}
                            <div className="pipeline-card-date">
                              Added {new Date(item.createdAt).toLocaleDateString('en-GH')}
                            </div>
                          </div>
                          <div className="pipeline-card-actions">
                            <button
                              className="btn btn-ghost btn-sm"
                              disabled={!canPrev}
                              onClick={() => moveStage(item.id, PIPELINE_STAGES[idx - 1].id)}
                              title="Move back"
                            >
                              <ArrowLeftIcon size={13} />
                            </button>
                            <button
                              className="btn btn-ghost btn-sm"
                              disabled={!canNext}
                              onClick={() => moveStage(item.id, PIPELINE_STAGES[idx + 1].id)}
                              title="Move forward"
                            >
                              <ArrowRightIcon size={13} />
                            </button>
                            <button
                              className="btn btn-ghost btn-sm text-danger"
                              onClick={() => removeItem(item.id)}
                              title="Remove from pipeline"
                            >
                              <Trash2Icon size={13} />
                            </button>
                          </div>
                        </div>
                      );
                    })}

                    {stageItemsList.length === 0 && (
                      <div className="pipeline-empty-col">
                        <p>No items</p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
