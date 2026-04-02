import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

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

  const updateItem = (id, updates) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, ...updates, updatedAt: new Date().toISOString() }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const moveStage = (id, stage) => {
    updateItem(id, { stage });
  };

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
