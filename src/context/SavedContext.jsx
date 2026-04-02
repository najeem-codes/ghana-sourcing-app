import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const SavedContext = createContext(null);

export function SavedProvider({ children }) {
  const [saved, setSaved] = useLocalStorage('gh_saved_products', []);

  const toggle = (productId) => {
    setSaved((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const isSaved = (productId) => saved.includes(productId);

  return (
    <SavedContext.Provider value={{ saved, toggle, isSaved }}>
      {children}
    </SavedContext.Provider>
  );
}

export function useSaved() {
  return useContext(SavedContext);
}
