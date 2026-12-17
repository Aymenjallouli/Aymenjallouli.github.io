'use client';

import Link from 'next/link';

import { useLanguage } from '@/lib/LanguageContext';
import { pagePaths } from '@/lib/seo';
import { PROJECTS, getProject } from '@/lib/projects';
import { STORIES } from '@/lib/v2';
import { useCopy, Rise, SecHead, Arrow } from './util';

const STORY_SLUGS = new Set(STORIES.map((s) => s.slug));

export default function Work() {
  const { lang, tp } = useLanguage();
  const c = useCopy().work;
  const kind = (p) => tp(`proj.kinds.${p.kind}`);
  const rest = PROJECTS.filter((p) => !STORY_SLUGS.has(p.slug));

  return (
    <section id="projects" className="v2-sec v2-work" aria-labelledby="v2-work-title">
      <div className="v2-wrap">
        <SecHead n="04" index={c.index} title={c.title} intro={c.intro} id="v2-work-title" />

        <ol className="v2-work__list">
          {STORIES.map((s, i) => {
            const p = getProject(s.slug);
            const href = pagePaths.project(s.slug)[lang];
            return (
              <li key={s.slug} className={`v2-story${i % 2 ? ' v2-story--flip' : ''}`}>
                <Rise className="v2-story__media">
                  <Link href={href} className="v2-story__img" tabIndex={-1} aria-hidden="true">
                    <img src={s.img} alt="" loading={i < 1 ? 'eager' : 'lazy'} decoding="async" />
                  </Link>
                  <span className="v2-story__idx mono" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')} / {String(STORIES.length).padStart(2, '0')}
                  </span>
                </Rise>

                <Rise className="v2-story__body" delay={80}>
                  <p className="v2-story__meta mono">
                    <span className={`v2-kind v2-kind--${p.kind}`}>{kind(p)}</span>
                    <span>{s.where[lang]}</span>
                    {s.year && <span>{s.year}</span>}
                  </p>
                  <h3 className="v2-story__name">
                    <Link href={href}>{s.name}</Link>
                  </h3>
                  <p className="v2-story__lede">{s.lede[lang]}</p>

                  <ul className="v2-story__built">
                    {s.points[lang].map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>

                  <ul className="v2-tags" aria-label={c.stack}>
                    {p.tech.map((tk) => (
                      <li key={tk}>{tk}</li>
                    ))}
                  </ul>

                  <div className="v2-story__links">
                    <Link className="v2-btn v2-btn--ink v2-btn--sm" href={href}>
                      {c.study} <Arrow size={14} />
                    </Link>
                    {p.live && (
                      <a className="v2-link" href={p.live} target="_blank" rel="noopener noreferrer">
                        {c.live} <Arrow dir="up" size={14} />
                        <span className="sr-only"> — {s.name}</span>
                      </a>
                    )}
                    {p.promo && (
                      <Link className="v2-link" href={`${href}#promo`}>
                        {p.promo[lang].cta}
                      </Link>
                    )}
                  </div>
                </Rise>
              </li>
            );
          })}
        </ol>

        <div className="v2-more">
          <h3 className="v2-more__h mono">{c.more}</h3>
          <ul className="v2-more__list">
            {rest.map((p) => (
              <li key={p.slug}>
                <Link href={pagePaths.project(p.slug)[lang]} className="v2-more__row">
                  <span className="v2-more__name">{p.t.split(' — ')[0]}</span>
                  <span className={`v2-kind v2-kind--${p.kind} mono`}>{kind(p)}</span>
                  <span className="v2-more__tech mono">{p.tech.slice(0, 3).join(' · ')}</span>
                  <Arrow size={16} />
                </Link>
              </li>
            ))}
          </ul>
          <Link className="v2-btn v2-btn--line" href={pagePaths.projects[lang]}>
            {c.all} <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
