'use client';

import Link from 'next/link';

import { useLanguage } from '@/lib/LanguageContext';
import { pagePaths } from '@/lib/seo';
import { EXPERIENCE, CERTS } from '@/lib/v2';
import { useCopy, Rise, SecHead } from './util';

const pick = (v, lang) => (v && typeof v === 'object' && !Array.isArray(v) ? v[lang] : v);

export default function Experience() {
  const { lang } = useLanguage();
  const c = useCopy().xp;
  const projectHref = (slug) => pagePaths.project(slug)[lang];

  return (
    <section id="experience" className="v2-sec v2-xp" aria-labelledby="v2-xp-title">
      <div className="v2-wrap">
        <SecHead n="02" index={c.index} title={c.title} id="v2-xp-title" />

        <ol className="v2-xp__list">
          {EXPERIENCE.map((job, i) => (
            <Rise as="li" key={i} className={`v2-xp__item${job.current ? ' is-current' : ''}`}>
              <div className="v2-xp__when mono">
                <span className="v2-xp__dates">{job.dates[lang]}</span>
                <span className="v2-xp__place">{job.place[lang]}</span>
                {job.current && (
                  <span className="v2-xp__now">
                    <span className="v2-live" aria-hidden="true" /> {lang === 'fr' ? 'En poste' : 'Current'}
                  </span>
                )}
              </div>

              <div className="v2-xp__what">
                <h3 className="v2-xp__org">{pick(job.org, lang)}</h3>
                <p className="v2-xp__role">{job.role[lang]}</p>

                {job.groups.map((g, gi) => (
                  <div key={gi} className="v2-xp__group">
                    {g.name && (
                      <p className="v2-xp__gname">
                        <Link href={projectHref(g.slug)}>{g.name}</Link>
                        <span>{g.sub[lang]}</span>
                      </p>
                    )}
                    {g.bullets && (
                    <ul className="v2-xp__bullets">
                      {g.bullets[lang].map((b, bi) =>
                        Array.isArray(b) ? (
                          <li key={bi}>
                            <Link href={projectHref(b[1])}>{b[0]}</Link>
                            {lang === 'fr' ? ' : ' : ': '}
                            {b[2]}
                          </li>
                        ) : (
                          <li key={bi}>{b}</li>
                        )
                      )}
                    </ul>
                    )}
                    {g.note && <p className="v2-xp__note">{g.note[lang]}</p>}
                    {g.tech && (
                      <ul className="v2-tags" aria-label={c.tech}>
                        {g.tech.map((tk) => (
                          <li key={tk}>{tk}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </Rise>
          ))}
        </ol>

        <div className="v2-certs">
          <h3 className="v2-certs__h mono">{c.certs}</h3>
          <ul className="v2-certs__list">
            {CERTS.map((ct, i) => (
              <Rise as="li" key={ct.name} delay={i * 80}>
                <span className="v2-certs__by mono">{ct.by}</span>
                <a className="v2-certs__name" href={ct.url} target="_blank" rel="noopener noreferrer">
                  {ct.name} <span aria-hidden="true">↗</span>
                </a>
                <span className="v2-certs__date mono">{ct.date[lang]}</span>
              </Rise>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
