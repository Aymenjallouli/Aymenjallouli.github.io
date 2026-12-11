'use client';

import { useEffect, useState } from 'react';

import { useLanguage } from '@/lib/LanguageContext';
import { CV_PDF, TRACE } from '@/lib/v2';
import { useCopy, useInView, Em, Arrow } from './util';

/**
 * The code card over the portrait: one Persohap live interview, followed
 * through the stack layer by layer. It types itself in once, when visible;
 * reduced-motion visitors see it complete.
 */
function Trace({ title, done }) {
  const [ref, inView] = useInView({ threshold: 0.3 });
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setShown(TRACE.length + 1);
      return undefined;
    }
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setShown(i);
      if (i > TRACE.length) clearInterval(id);
    }, 320);
    return () => clearInterval(id);
  }, [inView]);

  return (
    <div className="v2-trace mono" ref={ref} aria-hidden="true">
      <div className="v2-trace__head">
        <span>trace</span>
        <span className="v2-trace__title">{title}</span>
      </div>
      <ol className="v2-trace__body">
        {TRACE.map((row, i) => (
          <li key={row.k} className={i < shown ? 'is-on' : ''}>
            <span className="v2-trace__i">{String(i + 1).padStart(2, '0')}</span>
            <span className="v2-trace__k">{row.k}</span>
            <span className="v2-trace__v">{row.v}</span>
            <span className="v2-trace__ok">ok</span>
          </li>
        ))}
      </ol>
      <div className={`v2-trace__foot${shown > TRACE.length ? ' is-on' : ''}`}>
        <span className="v2-trace__pulse" /> {done}
        <span className="v2-trace__caret" />
      </div>
    </div>
  );
}

export default function Hero() {
  const { lang } = useLanguage();
  const c = useCopy().hero;

  return (
    <section id="home" className="v2-hero" aria-labelledby="v2-hero-title">
      <div className="v2-wrap">
        <div className="v2-hero__folio mono">
          <span>
            {c.folio[0]} <span className="v2-hero__sep">/</span> {c.folio[1]}
          </span>
          <span className="v2-hero__status">
            <span className="v2-live" aria-hidden="true" />
            {c.status}
          </span>
        </div>

        <div className="v2-hero__grid">
          <div className="v2-hero__copy">
            <p className="v2-hero__kicker mono">{c.kicker}</p>
            <h1 className="v2-hero__name" id="v2-hero-title">
              <span className="v2-hero__line">
                <span>Aymen</span>
              </span>
              <span className="v2-hero__line">
                <span>Jallouli</span>
              </span>
            </h1>
            <p className="v2-hero__statement">
              <Em text={c.statement} />
            </p>
            <p className="v2-hero__desc">{c.desc}</p>
            <div className="v2-hero__ctas">
              <a className="v2-btn v2-btn--ink" href="#projects">
                {c.ctaWork} <Arrow />
              </a>
              <a className="v2-btn v2-btn--line" href={CV_PDF[lang]} download>
                {c.ctaCv} <Arrow dir="down" />
              </a>
              <a className="v2-link v2-hero__talk" href="#contact">
                {c.ctaTalk} <Arrow size={14} />
              </a>
            </div>
          </div>

          <figure className="v2-hero__fig">
            <div className="v2-hero__frame">
              <span className="v2-hero__tick v2-hero__tick--tl" aria-hidden="true" />
              <span className="v2-hero__tick v2-hero__tick--br" aria-hidden="true" />
              <img
                src="/assets/aymen-portrait.webp"
                alt={lang === 'fr' ? 'Portrait d’Aymen Jallouli' : 'Portrait of Aymen Jallouli'}
                width={720}
                height={899}
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <figcaption className="v2-hero__cap mono">
              <span>{c.fig}</span>
              <span>{c.place}</span>
            </figcaption>
            <Trace title={c.traceTitle} done={c.traceDone} />
          </figure>
        </div>
      </div>
    </section>
  );
}
