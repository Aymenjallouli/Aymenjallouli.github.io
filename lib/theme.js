/**
 * Two complete looks over the same markup: "pro" (clean, corporate — the
 * default) and "spidey" (the comic-book edition).
 *
 * The active theme lives in a `data-theme` attribute on <html>. The server
 * always renders the default, and the choice is deliberately NOT remembered:
 * every page load opens the professional site, and the comic edition only ever
 * appears after the visitor clicks for it. Everything visual hangs off that attribute in CSS — no
 * React state, which is what keeps hydration identical for both.
 */
export const DEFAULT_THEME = 'pro';

export const getTheme = () =>
  (typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme')) || DEFAULT_THEME;

/**
 * Switches theme for this page view. Where the browser supports View
 * Transitions, the new theme grows out of `origin` (the toggle button) as an
 * expanding circle; everywhere else, and for reduced-motion users, it is an
 * instant swap.
 */
/**
 * The home page draws each theme with its own React tree (see HomePage), so
 * after the attribute flips there is a render, and possibly a chunk download,
 * before the new look exists. HomePage sets `window.__ajThemeSwap` and each tree
 * fires 'aj-theme-ready' once mounted; the view transition waits for that (or
 * gives up after a moment) so it never snapshots a half-swapped page.
 */
function waitForSwap() {
  if (typeof window === 'undefined' || !window.__ajThemeSwap) return undefined;
  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      window.removeEventListener('aj-theme-ready', finish);
      resolve();
    };
    window.addEventListener('aj-theme-ready', finish);
    setTimeout(finish, 1200);
  });
}

export function setTheme(next, origin) {
  const root = document.documentElement;
  const apply = () => {
    root.setAttribute('data-theme', next);
    return waitForSwap();
  };

  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduce) {
    apply();
    return;
  }

  const r = origin && origin.getBoundingClientRect();
  const x = r ? r.left + r.width / 2 : window.innerWidth / 2;
  const y = r ? r.top + r.height / 2 : 0;
  const end = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  const vt = document.startViewTransition(apply);
  vt.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
        { duration: 720, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    })
    .catch(() => {});
}
