/**
 * SavedContext.jsx
 * Global state for bookmarked/saved products. Stores an array of product IDs
 * in localStorage under 'gh_saved_products' so the list persists across sessions.
 * Wrap your app in <SavedProvider> and read/update state with useSaved().
 */
import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const SavedContext = createContext(null);

export function SavedProvider({ children }) {
  const [saved, setSaved] = useLocalStorage('gh_saved_products', []);

  /**
   * Adds a product to saved if it isn't already there; removes it if it is.
   * @param {string} productId
   */
  const toggle = (productId) => {
    setSaved((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  /** Returns true if the given product id is in the saved list. */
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
