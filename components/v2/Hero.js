'use client';

import { useEffect, useRef } from 'react';

import { useLanguage } from '@/lib/LanguageContext';
import { CV_PDF } from '@/lib/v2';
import { useCopy, Em, Arrow } from './util';

/**
 * The opening screen. The portrait stands in the middle, in front of the
 * surname set very large, so the head reads as coming out of the page. Text
 * sits in the two side columns. The photo is revealed once, from the bottom
 * line up. Scrolling then pulls the layers apart at different speeds.
 */
const WORD = 'Jallouli';

/**
 * Writes the hero's scroll progress (0 at the top, 1 once it has gone) to
 * --p, eased towards the real position every frame so the layers glide
 * instead of jumping with each wheel step. Off for reduced motion.
 */
function useScrollDepth() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let target = 0;
    let current = 0;
    let frame = 0;

    const tick = () => {
      current += (target - current) * 0.085;
      if (Math.abs(target - current) < 0.0004) current = target;
      el.style.setProperty('--p', current.toFixed(4));
      frame = current === target ? 0 : requestAnimationFrame(tick);
    };
    const onScroll = () => {
      target = Math.min(1, Math.max(0, window.scrollY / (el.offsetHeight * 0.85)));
      if (!frame) frame = requestAnimationFrame(tick);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return ref;
}
export default function Hero() {
  const { lang } = useLanguage();
  const c = useCopy().hero;
  const depth = useScrollDepth();

  return (
    <section id="home" className="v2-hero" aria-labelledby="v2-hero-title" ref={depth}>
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

        <div className="v2-hero__stage">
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

          <div className="v2-hero__side">
            <p className="v2-hero__statement">
              <Em text={c.statement} />
            </p>
            <p className="v2-hero__place mono">{c.place}</p>
          </div>

          <div className="v2-hero__visual">
            <p className="v2-hero__word" aria-hidden="true">
              {[...WORD].map((ch, i) => (
                <span key={i} style={{ '--i': i }}>
                  {ch}
                </span>
              ))}
            </p>
            <figure className="v2-hero__fig">
              <img
                className="v2-hero__me"
                src="/assets/aymen-portrait-studio.webp"
                alt={lang === 'fr' ? 'Portrait d’Aymen Jallouli' : 'Portrait of Aymen Jallouli'}
                width={1024}
                height={1250}
                fetchPriority="high"
                decoding="async"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
