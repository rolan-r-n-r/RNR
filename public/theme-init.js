/* global window, document */
/* Blocking theme bootstrap executed in <head> before first paint to prevent FOUC.
 * Complies with CSP `script-src 'self'`. Must stay in sync with src/styles/theme.tsx. */
(function () {
  var STORAGE_KEY = 'rnr-theme';
  var THEME_COLORS = { light: '#E9EAE6', dark: '#15191B' };
  var theme = 'light';

  try {
    var stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      theme = stored;
    } else if (
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    ) {
      theme = 'dark';
    }
  } catch {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    ) {
      theme = 'dark';
    }
  }

  var root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;

  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', THEME_COLORS[theme]);
  }
})();
