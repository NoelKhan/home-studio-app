'use client';
// localStorage-backed state shared across components and tabs. Server rendering and
// the first client render use the fallback, so pages hydrate without mismatches.
import { useCallback, useMemo, useSyncExternalStore } from 'react';

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener('storage', callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', callback);
  };
}

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function parse<T>(raw: string | null, fallback: T): T {
  if (raw === null) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const KEYS = {
  plans: 'home-studio:plans',
  diagrams: 'home-studio:diagrams',
  camera: 'home-studio:camera',
  place: 'home-studio:place',
} as const;

/**
 * `fallback` must be stable (a module-level constant), since it is returned as-is
 * whenever nothing is stored.
 */
export function useStored<T>(key: string, fallback: T): [T, (next: T | ((prev: T) => T)) => void, boolean] {
  const raw = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => null
  );
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
  const value = useMemo(() => parse(raw, fallback), [raw, fallback]);
  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      const prev = parse(read(key), fallback);
      const v = typeof next === 'function' ? (next as (p: T) => T)(prev) : next;
      try {
        window.localStorage.setItem(key, JSON.stringify(v));
      } catch {
        // Storage full or blocked (private mode): keep working for this render only.
      }
      listeners.forEach((l) => l());
    },
    [key, fallback]
  );
  return [value, set, hydrated];
}
