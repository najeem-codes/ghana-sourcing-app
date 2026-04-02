/**
 * PipelineContext.jsx
 * Global state for the sourcing pipeline — a kanban-style board where users
 * track products from initial research through to arrival in Ghana.
 *
 * State is persisted to localStorage under the key 'gh_pipeline' so it
 * survives page refreshes. Wrap your app in <PipelineProvider> and consume
 * state with the usePipeline() hook.
 */
import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

/**
 * Ordered list of pipeline stages a product moves through.
 * Each stage has a unique id, a display label, and a colour used in the UI.
 */
export const PIPELINE_STAGES = [
  { id: 'researching', label: 'Researching', color: '#6366f1' },
  { id: 'sampling', label: 'Sampling', color: '#f59e0b' },
  { id: 'negotiating', label: 'Negotiating', color: '#8b5cf6' },
  { id: 'ordered', label: 'Ordered', color: '#3b82f6' },
  { id: 'shipped', label: 'Shipped', color: '#06b6d4' },
  { id: 'arrived', label: 'Arrived', color: '#10b981' },
];

const PipelineContext = createContext(null);

export function PipelineProvider({ children }) {
  const [items, setItems] = useLocalStorage('gh_pipeline', []);

  /**
   * Adds a new product to the pipeline, defaulting to the 'researching' stage.
   * @param {object} item - Partial pipeline item (must include productId and productName)
   * @returns {object} The newly created pipeline item with generated id and timestamps
   */
  const addItem = (item) => {
    const newItem = {
      id: `pipe_${Date.now()}`,
      stage: 'researching',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      quantity: 1,
      notes: '',
      ...item,
    };
    setItems((prev) => [newItem, ...prev]);
    return newItem;
  };

  /**
   * Merges `updates` into the pipeline item with the given id, and refreshes updatedAt.
   * @param {string} id - Pipeline item id (pipe_<timestamp>)
   * @param {object} updates - Fields to merge into the item
   */
  const updateItem = (id, updates) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, ...updates, updatedAt: new Date().toISOString() }
          : item
      )
    );
  };

  /**
   * Permanently removes a pipeline item by id.
   * @param {string} id - Pipeline item id
   */
  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  /**
   * Moves a pipeline item to a different stage (e.g. 'researching' → 'sampling').
   * @param {string} id - Pipeline item id
   * @param {string} stage - Target stage id from PIPELINE_STAGES
   */
  const moveStage = (id, stage) => {
    updateItem(id, { stage });
  };

  /** Returns true if a product is already tracked in the pipeline. */
  const isInPipeline = (productId) => items.some((i) => i.productId === productId);

  return (
    <PipelineContext.Provider value={{ items, addItem, updateItem, removeItem, moveStage, isInPipeline }}>
      {children}
    </PipelineContext.Provider>
  );
}

export function usePipeline() {
  return useContext(PipelineContext);
}
