/**
 * useLocalStorage.js
 * Custom hook that mirrors React state to localStorage so values persist
 * across page refreshes. Used by PipelineContext and SavedContext.
 */
import { useState } from 'react';

/**
 * Works exactly like useState but syncs the value to localStorage under `key`.
 * On first render it reads any previously stored value; if nothing is stored
 * (or JSON parsing fails) it falls back to `initialValue`.
 *
 * @param {string} key - localStorage key to read/write
 * @param {*} initialValue - value to use when nothing is stored yet
 * @returns {[*, Function]} [storedValue, setValue] — same API as useState
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
}
