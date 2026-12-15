'use client';

import Link from 'next/link';

import { useLanguage } from '@/lib/LanguageContext';
import { getService } from '@/lib/pricing';
import { SERVICE_LINKS, servicePath } from '@/lib/service-links';
import { useQuote } from '@/components/QuoteProvider';
import { useCopy, Rise, SecHead, Arrow } from './util';

/* The four services the redesign leads with; the quote builder lists them all. */
const SHOWN = ['webapp', 'vitrine', 'ecommerce', 'care'];

export default function Services() {
  const { lang } = useLanguage();
  const c = useCopy().svc;
  const { open } = useQuote();

  return (
    <section id="services" className="v2-sec v2-svc" aria-labelledby="v2-svc-title">
      <div className="v2-wrap">
        <SecHead n="06" index={c.index} title={c.title} intro={c.intro} id="v2-svc-title" />

        <ul className="v2-svc__grid">
          {SHOWN.map(getService)
            .filter(Boolean)
            .map((s, i) => (
              <Rise as="li" key={s.id} delay={(i % 2) * 90} className="v2-svc__card">
                <p className="v2-svc__n mono">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="v2-svc__name">{s.name[lang]}</h3>
                <p className="v2-svc__pitch">{s.pitch[lang]}</p>
                <h4 className="v2-svc__k mono">{c.includes}</h4>
                <ul className="v2-svc__incl">
                  {s.includes[lang].map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <dl className="v2-svc__meta">
                  <div>
                    <dt className="mono">{c.timeline}</dt>
                    <dd>{s.delivery[lang]}</dd>
                  </div>
                  <div>
                    <dt className="mono">{c.price}</dt>
                    <dd>{c.quote}</dd>
                  </div>
                </dl>
                <button type="button" className="v2-btn v2-btn--line v2-svc__btn" onClick={() => open(s.id)}>
                  {c.request} <Arrow size={14} />
                  <span className="sr-only"> — {s.name[lang]}</span>
                </button>
              </Rise>
            ))}
        </ul>

        <div className="v2-svc__foot">
          <p>{c.builderNote}</p>
          <button type="button" className="v2-btn v2-btn--ink" onClick={() => open()}>
            {c.builder} <Arrow />
          </button>
        </div>

        <nav className="v2-sp__more" aria-label={c.others}>
          <p className="mono">{c.others}</p>
          <ul>
            {SERVICE_LINKS.map((s) => (
              <li key={s.id}>
                <Link href={servicePath(s)[lang]}>{s.nav[lang]}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
