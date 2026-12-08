import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'rnr-theme';

export const THEME_COLORS: Record<Theme, string> = {
  light: '#E9EAE6',
  dark: '#15191B',
};

export function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark';
}

export function readStoredTheme(storage: Pick<Storage, 'getItem'> | null | undefined): Theme | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(THEME_STORAGE_KEY);
    return isTheme(raw) ? raw : null;
  } catch {
    return null;
  }
}

export function writeStoredTheme(
  storage: Pick<Storage, 'setItem'> | null | undefined,
  theme: Theme
): void {
  if (!storage) return;
  try {
    storage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage unavailable (private browsing or sandboxed iframe) — fail gracefully.
  }
}

export function getSystemTheme(matchMediaFn?: typeof window.matchMedia): Theme {
  const mm = matchMediaFn ?? (typeof window !== 'undefined' ? window.matchMedia : undefined);
  if (!mm) return 'light';
  try {
    return mm('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function resolveInitialTheme(
  storage?: Pick<Storage, 'getItem'> | null,
  matchMediaFn?: typeof window.matchMedia
): Theme {
  const stored = readStoredTheme(storage);
  if (stored) return stored;
  return getSystemTheme(matchMediaFn);
}

export function applyThemeToDocument(theme: Theme, doc: Document = document): void {
  const root = doc.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;

  const meta = doc.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', THEME_COLORS[theme]);
  }
}

interface ThemeContextValue {
  theme: Theme;
  setTheme: (next: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof document !== 'undefined' && isTheme(document.documentElement.dataset.theme)) {
      return document.documentElement.dataset.theme;
    }
    if (typeof window !== 'undefined') {
      return resolveInitialTheme(window.localStorage, window.matchMedia);
    }
    return 'light';
  });

  const transitionTimerRef = useRef<number | null>(null);

  const triggerTransitionClass = useCallback(() => {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const root = document.documentElement;
    root.classList.add('theme-switching');
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
    }
    transitionTimerRef.current = window.setTimeout(() => {
      root.classList.remove('theme-switching');
      transitionTimerRef.current = null;
    }, 260);
  }, []);

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  useEffect(() => () => {
    if (transitionTimerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(transitionTimerRef.current);
    }
  }, []);

  // Follow OS color scheme changes only when user has not explicitly picked a theme.
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');

    const onMediaChange = (event: MediaQueryListEvent) => {
      if (readStoredTheme(window.localStorage) !== null) return;
      triggerTransitionClass();
      setThemeState(event.matches ? 'dark' : 'light');
    };

    mql.addEventListener('change', onMediaChange);
    return () => mql.removeEventListener('change', onMediaChange);
  }, [triggerTransitionClass]);

  const setTheme = useCallback((next: Theme) => {
    triggerTransitionClass();
    writeStoredTheme(typeof window !== 'undefined' ? window.localStorage : null, next);
    setThemeState(next);
  }, [triggerTransitionClass]);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  }, [theme, setTheme]);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, setTheme, toggleTheme }),
    [theme, setTheme, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
