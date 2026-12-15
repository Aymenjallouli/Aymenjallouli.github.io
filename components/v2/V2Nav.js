'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';

import { useLanguage } from '@/lib/LanguageContext';
import { pagePaths } from '@/lib/seo';
import { NAV, SOCIAL, CV_PDF } from '@/lib/v2';
import ThemeToggle from '@/components/ThemeToggle';
import { useCopy, Arrow } from './util';

const SPY = [...NAV.map((n) => n.id), 'contact'];

/**
 * The redesign's header. Fixed, quiet at the top of the page, and it tucks
 * itself away while you read downwards and comes back as soon as you scroll up.
 *
 * @param base   Prefix for in-page anchors ('' on the home page, the home path
 *               elsewhere) so the links work from the project pages too.
 * @param paths  {en, fr} URLs of the current page for the language switch.
 * @param spy    Highlight the section in view (home page only).
 * @param themeToggle  Off on pages that have no comic edition.
 */
export default function V2Nav({ base = '', paths = pagePaths.home, spy = true, themeToggle = true }) {
  const { lang, t } = useLanguage();
  const c = useCopy();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let frame = 0;
    let lastY = window.scrollY;
    const measure = () => {
      frame = 0;
      const y = window.scrollY;
      setSolid(y > 8);
      setHidden(y > 320 && y > lastY + 2);
      if (y < lastY - 2 || y < 320) setHidden(false);
      lastY = y;
      if (!spy) return;
      const line = window.innerHeight * 0.35;
      let current = '';
      SPY.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      });
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [spy]);

  /* Menu: lock the page behind it, close on Esc or once we are wide again. */
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 1080) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);
  const href = (id) => `${base}#${id}`;

  const lang2 = (
    <div className="v2-lang" role="group" aria-label={t('a11y.lang')}>
      <Link href={paths.en} hrefLang="en" className={lang === 'en' ? 'is-on' : ''} aria-current={lang === 'en' ? 'true' : undefined}>
        EN
      </Link>
      <Link href={paths.fr} hrefLang="fr" className={lang === 'fr' ? 'is-on' : ''} aria-current={lang === 'fr' ? 'true' : undefined}>
        FR
      </Link>
    </div>
  );

  return (
    <header className={`v2-nav${solid ? ' is-solid' : ''}${hidden && !open ? ' is-hidden' : ''}${open ? ' is-open' : ''}`}>
      <div className="v2-nav__bar">
        <a href={href('home')} className="v2-nav__brand" onClick={close} aria-label={c.nav.home}>
          <span className="v2-nav__mark" aria-hidden="true">
            AJ
          </span>
          <span className="v2-nav__name" aria-hidden="true">
            Aymen Jallouli
          </span>
        </a>

        <nav className="v2-nav__links" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={href(n.id)} className={active === n.id ? 'is-active' : ''} aria-current={active === n.id ? 'true' : undefined}>
              {n[lang]}
            </a>
          ))}
        </nav>

        <div className="v2-nav__end">
          {themeToggle && <ThemeToggle />}
          {lang2}
          <a href={href('contact')} className={`v2-btn v2-btn--ink v2-btn--sm v2-nav__cta${active === 'contact' ? ' is-active' : ''}`}>
            {c.nav.talk}
          </a>
          <button
            type="button"
            className="v2-nav__burger"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="v2-menu"
          >
            <span className="mono">{open ? c.nav.close : c.nav.menu}</span>
            <span className="v2-nav__burger-lines" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      <div id="v2-menu" className="v2-menu" hidden={!open}>
        <nav aria-label="Mobile">
          <ol className="v2-menu__list">
            {[...NAV, { id: 'contact', en: 'Contact', fr: 'Contact' }].map((n, i) => (
              <li key={n.id} style={{ '--i': i }}>
                <a href={href(n.id)} onClick={close} className={active === n.id ? 'is-active' : ''}>
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                  {n[lang]}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="v2-menu__foot">
          {lang2}
          <a href={CV_PDF[lang]} download className="v2-link">
            CV (PDF) <Arrow dir="down" size={14} />
          </a>
          <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" className="v2-link">
            LinkedIn <Arrow dir="up" size={14} />
          </a>
          <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer" className="v2-link">
            GitHub <Arrow dir="up" size={14} />
          </a>
        </div>
      </div>
    </header>
  );
}
