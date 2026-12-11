'use client';

import { useSyncExternalStore } from 'react';
import { DEFAULT_THEME } from './theme';

/* Follows <html data-theme> — the one place the theme lives — so components can
   render per theme. The server snapshot is the default theme, which keeps
   hydration identical; a returning comic visitor re-renders right after. */
const subscribe = (cb) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => mo.disconnect();
};
const read = () => document.documentElement.getAttribute('data-theme') || DEFAULT_THEME;
const server = () => DEFAULT_THEME;

export const useThemeAttr = () => useSyncExternalStore(subscribe, read, server);
