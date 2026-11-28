import { useCallback, useEffect, useState } from 'react';
import { readStorage, writeStorage } from '../utils/storage';

/**
 * Syncs a piece of React state with browser LocalStorage.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readStorage(key, initialValue));

  useEffect(() => {
    writeStorage(key, value);
  }, [key, value]);

  const setStoredValue = useCallback((updater) => {
    setValue((prev) =>
      typeof updater === 'function' ? updater(prev) : updater
    );
  }, []);

  return [value, setStoredValue];
}
