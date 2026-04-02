/**
 * AddToPipelineModal.jsx
 * Modal dialog for adding a product to the sourcing pipeline.
 * Lets the user choose the starting pipeline stage, set an initial quantity
 * (defaults to the product's MOQ), and optionally add notes before saving.
 * Clicking the overlay or Cancel button closes the modal without saving.
 *
 * @prop {object}   product  - The product being added (needs id, name, moq)
 * @prop {Function} onClose  - Callback to close the modal
 */
import { useState } from 'react';
import { XIcon } from 'lucide-react';
import { usePipeline, PIPELINE_STAGES } from '../context/PipelineContext';
import './AddToPipelineModal.css';

export default function AddToPipelineModal({ product, onClose }) {
  const { addItem } = usePipeline();
  const [form, setForm] = useState({
    stage: 'researching',
    quantity: product.moq || 10,
    notes: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addItem({ productId: product.id, productName: product.name, ...form });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add to Sourcing Pipeline</h2>
          <button className="btn btn-ghost" onClick={onClose}><XIcon size={18} /></button>
        </div>

        <p className="modal-product-name">{product.name}</p>

        <form onSubmit={handleSubmit} className="modal-form">
          <label>
            Pipeline Stage
            <select value={form.stage} onChange={(e) => setForm({ ...form, stage: e.target.value })}>
              {PIPELINE_STAGES.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </label>

          <label>
            Quantity (units)
            <input
              type="number"
              min={1}
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })}
            />
          </label>

          <label>
            Notes
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="e.g., Need to confirm lead time, request sample first..."
              rows={3}
            />
          </label>

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Add to Pipeline</button>
          </div>
        </form>
      </div>
    </div>
  );
}
