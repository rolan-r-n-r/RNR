import { describe, expect, it } from 'vitest';
import {
  THEME_STORAGE_KEY,
  getSystemTheme,
  readStoredTheme,
  resolveInitialTheme,
  writeStoredTheme,
} from './theme';

function createMemoryStorage(initial: Record<string, string> = {}) {
  const store = new Map(Object.entries(initial));
  return {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, val: string) => {
      store.set(key, val);
    },
  };
}

function createMatchMedia(prefersDark: boolean) {
  return ((query: string) => ({
    matches: prefersDark && query.includes('dark'),
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })) as typeof window.matchMedia;
}

describe('theme utilities', () => {
  it('defaults to light when neither storage nor dark system preference exists', () => {
    const storage = createMemoryStorage();
    expect(resolveInitialTheme(storage, createMatchMedia(false))).toBe('light');
  });

  it('follows system prefers-color-scheme on first visit without stored preference', () => {
    const storage = createMemoryStorage();
    expect(getSystemTheme(createMatchMedia(true))).toBe('dark');
    expect(resolveInitialTheme(storage, createMatchMedia(true))).toBe('dark');
  });

  it('prefers explicit stored user choice over system preference', () => {
    const storage = createMemoryStorage({ [THEME_STORAGE_KEY]: 'light' });
    expect(resolveInitialTheme(storage, createMatchMedia(true))).toBe('light');

    writeStoredTheme(storage, 'dark');
    expect(readStoredTheme(storage)).toBe('dark');
    expect(resolveInitialTheme(storage, createMatchMedia(false))).toBe('dark');
  });

  it('ignores invalid stored values and handles throwing storage cleanly', () => {
    const invalidStorage = createMemoryStorage({ [THEME_STORAGE_KEY]: 'sepia' });
    expect(readStoredTheme(invalidStorage)).toBeNull();
    expect(resolveInitialTheme(invalidStorage, createMatchMedia(true))).toBe('dark');

    const throwingStorage = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('blocked');
      },
    };
    expect(() => writeStoredTheme(throwingStorage, 'dark')).not.toThrow();
    expect(resolveInitialTheme(throwingStorage, createMatchMedia(false))).toBe('light');
  });
});
