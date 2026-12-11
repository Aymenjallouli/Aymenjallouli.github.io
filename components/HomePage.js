'use client';

import { useEffect, useState } from 'react';

import dynamic from 'next/dynamic';

import V2Home from '@/components/v2/V2Home';
import Guide from '@/components/Guide';
import { useThemeAttr } from '@/lib/useTheme';
import { useLanguage } from '@/lib/LanguageContext';

/** Appears once you're past the hero; returns you to the top. */
const BackToTop = ({ label }) => {
  const [on, setOn] = useState(false);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      setOn(window.scrollY > window.innerHeight * 0.9);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <button
      type="button"
      className={`totop${on ? ' is-on' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={label}
      tabIndex={on ? 0 : -1}
    >
      ▲
    </button>
  );
};

const loadComic = () => import('@/components/ComicHome');
const ComicHome = dynamic(loadComic, { ssr: false, loading: () => <div className="comic-boot" aria-hidden="true" /> });

/**
 * The home page draws each theme with its own tree: the redesign by default,
 * the comic edition once a visitor switches. The server always renders the
 * redesign (what crawlers and first-time visitors get); a returning comic
 * visitor sees a plain comic-coloured screen for the moment it takes to load.
 */
export default function HomePage() {
  const { t } = useLanguage();
  const theme = useThemeAttr();

  /* Let setTheme wait for the swap, and warm the comic chunk on intent. */
  useEffect(() => {
    window.__ajThemeSwap = true;
    window.__ajPreloadComic = loadComic;
    return () => {
      window.__ajThemeSwap = false;
      window.__ajPreloadComic = undefined;
    };
  }, []);

  return (
    <div className="page">
      <a className="skip-link" href="#main">
        {t('a11y.skip')}
      </a>

      {theme === 'spidey' ? (
        <ComicHome />
      ) : (
        <>
          <div className="th-p">
            <V2Home />
          </div>
          <div className="th-s comic-boot" aria-hidden="true" />
        </>
      )}

      <BackToTop label={t('a11y.top')} />
      <Guide />
    </div>
  );
}
