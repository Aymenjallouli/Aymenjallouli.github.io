'use client';

import { useEffect } from 'react';
import Link from 'next/link';

import { useLanguage } from '@/lib/LanguageContext';
import { useQuote } from '@/components/QuoteProvider';
import { whatsappUrl } from '@/lib/pricing';
import { getProject } from '@/lib/projects';
import { pagePaths } from '@/lib/seo';
import { SERVICE_LINKS, servicePath } from '@/lib/service-links';
import { localePath } from '@/lib/site';
import { DEFAULT_THEME } from '@/lib/theme';
import V2Nav from './V2Nav';
import Footer from './Footer';
import { useCopy, Em, Arrow } from './util';

/**
 * One service, written for someone who arrived from a search and may never see
 * the home page. Nothing is hidden behind a click: crawlers and readers get
 * the same text. These pages only exist in the professional look.
 */
export default function ServicePage({ service: s }) {
  const { lang, t } = useLanguage();
  const { open } = useQuote();
  const c = useCopy();
  const p = s[lang];
  const home = localePath(lang);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', DEFAULT_THEME);
  }, []);

  return (
    <div className="page v2 v2-sp">
      <a className="skip-link" href="#main">
        {t('a11y.skip')}
      </a>
      <V2Nav base={home} paths={servicePath(s)} spy={false} themeToggle={false} />

      <main id="main">
        <header className="v2-wrap v2-sp__head">
          <nav className="v2-sp__crumbs mono" aria-label="Breadcrumb">
            <Link href={home}>{t('nav.home')}</Link>
            <span aria-hidden="true">/</span>
            <Link href={`${home}#services`}>{c.svc.index}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{s.nav[lang]}</span>
          </nav>
          <h1 className="v2-sp__title">
            <Em text={p.h1} />
          </h1>
          <div className="v2-sp__lead">
            <p>{p.intro}</p>
            <div className="v2-sp__cta">
              <button type="button" className="v2-btn v2-btn--ink" onClick={() => open(s.quote)}>
                {c.svc.request} <Arrow />
              </button>
              <a className="v2-link" href={whatsappUrl(t('quote.msgHello'))} target="_blank" rel="noopener noreferrer">
                WhatsApp <Arrow dir="up" size={13} />
              </a>
            </div>
          </div>
        </header>

        <section className="v2-wrap v2-sp__sec" aria-labelledby="sp-needs">
          <h2 id="sp-needs">{p.needsH}</h2>
          <ul className="v2-sp__needs">
            {p.needs.map(([h, d]) => (
              <li key={h}>
                <h3>{h}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="v2-sp__band" aria-labelledby="sp-work">
          <div className="v2-wrap">
            <h2 id="sp-work">{p.workH}</h2>
            <ul className="v2-sp__work">
              {s.work.map(getProject).map((pr) => (
                <li key={pr.slug}>
                  <Link href={pagePaths.project(pr.slug)[lang]}>
                    <img src={pr.img} alt="" loading="lazy" decoding="async" width="1200" height="750" />
                    <span className={`v2-kind v2-kind--${pr.kind}`}>{t(`proj.kinds.${pr.kind}`)}</span>
                    <strong>{pr.t}</strong>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="v2-wrap v2-sp__sec" aria-labelledby="sp-how">
          <h2 id="sp-how">{p.howH}</h2>
          <ol className="v2-sp__how">
            {p.how.map(([h, d], i) => (
              <li key={h}>
                <span className="mono" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{h}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="v2-wrap v2-sp__sec" aria-labelledby="sp-faq">
          <h2 id="sp-faq">{p.faqH}</h2>
          <div className="v2-sp__faq">
            {p.faq.map(([q, a]) => (
              <div key={q}>
                <h3>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="v2-sp__end">
          <div className="v2-wrap">
            <h2>
              <Em text={p.cta} />
            </h2>
            <button type="button" className="v2-btn v2-btn--red" onClick={() => open(s.quote)}>
              {c.svc.request} <Arrow />
            </button>
            <nav className="v2-sp__more" aria-label={c.svc.otherPages}>
              <p className="mono">{c.svc.otherPages}</p>
              <ul>
                {SERVICE_LINKS.filter((x) => x.id !== s.id).map((x) => (
                  <li key={x.id}>
                    <Link href={servicePath(x)[lang]}>{x.nav[lang]}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>
      </main>
      <Footer base={home} comic={false} />
    </div>
  );
}
