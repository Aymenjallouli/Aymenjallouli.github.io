'use client';

import { track } from '@vercel/analytics';

import { useLanguage } from '@/lib/LanguageContext';
import { getTheme, setTheme } from '@/lib/theme';
import { BriefcaseIcon, SpiderMark } from './icons';

/**
 * Pro ⇄ comic switch. Both faces are rendered and CSS shows the one that
 * matches the current theme, so the button is right from the first paint.
 * `data-tour` lets the guided tour point at it.
 */
export default function ThemeToggle() {
  const { t } = useLanguage();

  /* On the home page the comic edition is its own chunk: start fetching it as
     soon as the visitor shows intent, so the switch itself is instant. */
  const warm = () => {
    if (typeof window !== 'undefined' && window.__ajPreloadComic) window.__ajPreloadComic().catch(() => {});
  };

  const flip = (e) => {
    const next = getTheme() === 'pro' ? 'spidey' : 'pro';
    setTheme(next, e.currentTarget);
    track('theme_switch', { to: next });
  };

  return (
    <button type="button" className="theme-toggle" data-tour="theme" onClick={flip} onPointerEnter={warm} onFocus={warm}>
      <span className="th-p theme-toggle__face">
        <SpiderMark size={16} />
        <span className="theme-toggle__txt" aria-hidden="true">
          {t('theme.toComic')}
        </span>
        <span className="sr-only">{t('theme.toComicLabel')}</span>
      </span>
      <span className="th-s theme-toggle__face">
        <BriefcaseIcon size={16} />
        <span className="theme-toggle__txt" aria-hidden="true">
          {t('theme.toPro')}
        </span>
        <span className="sr-only">{t('theme.toProLabel')}</span>
      </span>
    </button>
  );
}
