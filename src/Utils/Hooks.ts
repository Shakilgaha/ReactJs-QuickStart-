import { useState, useEffect } from 'react';
import type { Params } from '../Types';

/**
 * Custom hook to debounce value changes (e.g. for search inputs)
 */
export function useDebounce<T>(value: T, delay: number = 500): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}

/**
 * Filter parameter helpers
 */
export function useFinancialYearsFilter(params?: Params): Params {
  return params || {};
}

export function useBranchFilter(params?: Params): Params {
  return params || {};
}
