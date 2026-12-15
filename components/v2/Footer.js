'use client';

import Link from 'next/link';

import { useLanguage } from '@/lib/LanguageContext';
import { track } from '@vercel/analytics';

import { setTheme } from '@/lib/theme';
import { SERVICE_LINKS, servicePath } from '@/lib/service-links';
import { NAV, SOCIAL, CV_PDF } from '@/lib/v2';
import { useCopy, Arrow } from './util';

export default function Footer({ base = '', comic = true }) {
  const { lang } = useLanguage();
  const c = useCopy().footer;

  return (
    <footer className="v2-footer">
      <div className="v2-wrap">
        <div className="v2-footer__top">
          <p className="v2-footer__line">{c.line}</p>

          <nav className="v2-footer__col" aria-label={c.sections}>
            <h2 className="mono">{c.sections}</h2>
            <ul>
              {[...NAV, { id: 'contact', en: 'Contact', fr: 'Contact' }].map((n) => (
                <li key={n.id}>
                  <a href={`${base}#${n.id}`}>{n[lang]}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="v2-footer__col">
            <h2 className="mono">{c.links}</h2>
            <ul>
              <li>
                <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn <Arrow dir="up" size={12} />
                </a>
              </li>
              <li>
                <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer">
                  GitHub <Arrow dir="up" size={12} />
                </a>
              </li>
              <li>
                <a href={`mailto:${SOCIAL.email}`}>Email</a>
              </li>
            </ul>
          </div>

          <div className="v2-footer__col">
            <h2 className="mono">{c.cv}</h2>
            <ul>
              <li>
                <a href={CV_PDF.en} download hrefLang="en">
                  English <Arrow dir="down" size={12} />
                </a>
              </li>
              <li>
                <a href={CV_PDF.fr} download hrefLang="fr">
                  Français <Arrow dir="down" size={12} />
                </a>
              </li>
            </ul>
          </div>

          {comic ? (
            <div className="v2-footer__comic">
              <p>{c.comic}</p>
              <button
                type="button"
                className="v2-link v2-link--light"
                onClick={(e) => {
                  setTheme('spidey', e.currentTarget);
                  track('theme_switch', { to: 'spidey', from: 'footer' });
                }}
              >
                {c.comicBtn} <Arrow size={13} />
              </button>
            </div>
          ) : (
            <nav className="v2-footer__col" aria-label="Services">
              <h2 className="mono">Services</h2>
              <ul>
                {SERVICE_LINKS.map((x) => (
                  <li key={x.id}>
                    <Link href={servicePath(x)[lang]}>{x.nav[lang]}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        <p className="v2-footer__word" aria-hidden="true">
          Aymen Jallouli
        </p>

        <div className="v2-footer__base mono">
          <span>
            © {new Date().getFullYear()} Aymen Jallouli. {c.rights}
          </span>
          <span>{lang === 'fr' ? 'Ariana, Tunisie' : 'Ariana, Tunisia'} · UTC+1</span>
          <a href={`${base}#home`}>
            {c.top} <Arrow dir="up" size={12} />
          </a>
        </div>
      </div>
    </footer>
  );
}
