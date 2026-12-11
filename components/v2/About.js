'use client';

import { useCopy, Rise, SecHead } from './util';

export default function About() {
  const c = useCopy().about;

  return (
    <section id="about" className="v2-sec v2-about" aria-labelledby="v2-about-title">
      <div className="v2-wrap">
        <SecHead n="01" index={c.index} title={c.title} id="v2-about-title" />

        <div className="v2-about__grid">
          <Rise className="v2-about__facts">
            <dl>
              {c.facts.map(([k, v]) => (
                <div key={k}>
                  <dt className="mono">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </Rise>

          <div className="v2-about__text">
            {c.body.map((p, i) => (
              <Rise as="p" key={i} delay={i * 80} className={i === 0 ? 'v2-about__lead' : ''}>
                {p}
              </Rise>
            ))}
          </div>
        </div>

        <ol className="v2-about__principles">
          {c.principles.map(([h, p], i) => (
            <Rise as="li" key={h} delay={i * 90}>
              <span className="mono v2-about__pn">{String(i + 1).padStart(2, '0')}</span>
              <h3>{h}</h3>
              <p>{p}</p>
            </Rise>
          ))}
        </ol>
      </div>
    </section>
  );
}
