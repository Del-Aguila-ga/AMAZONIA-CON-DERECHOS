import { useState, useEffect, useCallback } from 'react';

/**
 * Persists user-typed form drafts in localStorage so refreshing the page
 * never erases anything a person has written.
 */
export function usePersistentDraft(storageKey, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return initialValue;
      const parsed = JSON.parse(raw);
      if (
        parsed &&
        typeof parsed === 'object' &&
        !Array.isArray(parsed) &&
        initialValue &&
        typeof initialValue === 'object' &&
        !Array.isArray(initialValue)
      ) {
        return { ...initialValue, ...parsed };
      }
      return parsed ?? initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      // Avoid storing huge inline base64 strings inside draft cache
      const toStore =
        value &&
        typeof value === 'object' &&
        !Array.isArray(value) &&
        typeof value.legalDocFileData === 'string' &&
        value.legalDocFileData.length > 250000
          ? { ...value, legalDocFileData: '' }
          : value;
      localStorage.setItem(storageKey, JSON.stringify(toStore));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [storageKey, value]);

  const clearDraft = useCallback(() => {
    setValue(initialValue);
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // Ignore
    }
  }, [storageKey, initialValue]);

  return [value, setValue, clearDraft];
}
