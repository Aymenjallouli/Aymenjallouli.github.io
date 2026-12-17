'use client';

import Link from 'next/link';

import Nav from '@/components/Nav';
import SiteFooter from '@/sections/SiteFooter';
import V2Nav from '@/components/v2/V2Nav';
import V2Footer from '@/components/v2/Footer';
import { useLanguage } from '@/lib/LanguageContext';
import { CATEGORY_LABELS } from '@/lib/translations';
import { PROJECTS } from '@/lib/projects';
import { pagePaths } from '@/lib/seo';
import { whatsappUrl } from '@/lib/pricing';
import { PERSON, localePath } from '@/lib/site';
import { useQuote } from '@/components/QuoteProvider';
import TT from '@/components/ThemeText';

const webLines = '/assets/spidey/web-lines.webp';

/** Up to three siblings, preferring ones that share a category. */
function related(project) {
  const others = PROJECTS.filter((p) => p.slug !== project.slug);
  const sameCat = others.filter((p) => p.cats.some((c) => project.cats.includes(c)));
  return [...sameCat, ...others.filter((p) => !sameCat.includes(p))].slice(0, 3);
}

export default function ProjectPage({ slug }) {
  const { lang, t } = useLanguage();
  const { open: openQuote } = useQuote();
  const project = PROJECTS.find((p) => p.slug === slug);
  const home = localePath(lang);
  const paths = pagePaths.project(slug);
  const cat = (c) => CATEGORY_LABELS[lang][c] || c;
  const promo = project.promo?.[lang];
  const shots = (project.shots || []).map((s) => (typeof s === 'string' ? { src: s, w: 1200, h: 565 } : s));

  return (
    <div className="page">
      <a className="skip-link" href="#main">
        {t('a11y.skip')}
      </a>

      {/* Each edition keeps its own header and footer; CSS shows the one that
          matches the theme, so switching on this page needs no re-render. */}
      <div className="th-p v2">
        <V2Nav base={home} paths={paths} spy={false} />
      </div>
      <div className="th-s">
        <Nav base={home} paths={paths} spy={false} />
      </div>

      <main id="main" className="proj-page">
        <img className="proj-page__lines" src={webLines} alt="" aria-hidden="true" loading="lazy" />

        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href={home}>{t('nav.home')}</Link>
            <span aria-hidden="true">›</span>
            <Link href={pagePaths.projects[lang]}>{t('nav.projects')}</Link>
            <span aria-hidden="true">›</span>
            <span aria-current="page">{project.t}</span>
          </nav>

          <div className="tag" style={{ transform: 'rotate(-1deg)' }}>
            {project.cats.map(cat).join(' • ')}
          </div>
          <h1 className="proj-page__title">{project.t}</h1>
          <p className="proj-page__lead">{project[lang]}</p>

          {/* Said up front, in words: a concept is not a client, and a project
              in development is not live. */}
          <div className="proj-notes">
            {project.concept && (
              <p className="proj-note proj-note--concept" role="note">
                {t('pages.conceptNote')}
              </p>
            )}
            {t('pages.kindNotes')[project.kind] && (
              <p className="proj-note" role="note">
                {t('pages.kindNotes')[project.kind]}
              </p>
            )}
            {project.wip && (
              <p className="proj-note proj-note--wip" role="note">
                {t('pages.wipNote')}
              </p>
            )}
          </div>

          <div className="proj-page__actions">
            {project.live && (
              <a className="btn btn--red" href={project.live} target="_blank" rel="noopener noreferrer">
                <span className="th-s">▶ </span>
                <TT k="pages.visit" />
                <span className="th-p"> ↗</span>
              </a>
            )}
            {promo && (
              <a className="btn btn--yellow" href="#promo">
                {promo.cta}
              </a>
            )}
            {project.linkedin && (
              <a className="btn btn--ghost" href={project.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <span className="th-p">↗</span>
              </a>
            )}
            {project.gh && (
              <a className="btn btn--yellow" href={project.gh} target="_blank" rel="noopener noreferrer">
                &lt;/&gt; <TT k="pages.sourceCode" />
              </a>
            )}
            {project.priv && (
              <span className="mini mini--priv">
                {t(project.kind === 'work' ? 'pages.privateRepoWork' : 'pages.privateRepo')}
              </span>
            )}
          </div>

          <div className="panel proj-shot">
            <img src={project.img} alt={`${project.t} — ${project[lang].slice(0, 80)}`} width="1200" height="750" />
            <span className="dots" aria-hidden="true" />
          </div>

          {shots.length > 0 && (
            <div className={`proj-shots${shots.some((s) => s[lang]) ? ' proj-shots--captioned' : ''}`}>
              {shots.map((s) => (
                <figure key={s.src} className="proj-fig">
                  <div className="panel proj-shot">
                    <img src={s.src} alt={s[lang] || project.t} loading="lazy" decoding="async" width={s.w} height={s.h} />
                  </div>
                  {s[lang] && <figcaption>{s[lang]}</figcaption>}
                </figure>
              ))}
            </div>
          )}
          {project.shotsNote && <p className="proj-shots__note">{project.shotsNote[lang]}</p>}

          {promo && (
            <section id="promo" className="panel proj-promo" aria-labelledby="promo-title">
              <div>
                <h2 id="promo-title">{promo.title}</h2>
                <p>{promo.text}</p>
              </div>
              <div className="proj-promo__actions">
                <a className="btn btn--yellow" href={whatsappUrl(promo.msg)} target="_blank" rel="noopener noreferrer">
                  {promo.whatsapp}
                </a>
                <a
                  className="btn btn--ghost"
                  href={`mailto:${PERSON.email}?subject=${encodeURIComponent(promo.subject)}&body=${encodeURIComponent(promo.msg)}`}
                >
                  {promo.email}
                </a>
              </div>
            </section>
          )}

          <div className="proj-meta">
            <div className="panel proj-meta__box">
              <h2>
                <TT k="pages.stack" />
              </h2>
              <div className="power__items">
                {project.tech.map((tk) => (
                  <span key={tk} className="chip">
                    {tk}
                  </span>
                ))}
              </div>
            </div>

            <div className="panel proj-meta__box">
              <h2>
                <TT k="pages.category" />
              </h2>
              <div className="power__items">
                {project.cats.map((c) => (
                  <span key={c} className="chip">
                    {cat(c)}
                  </span>
                ))}
              </div>
              {project.city && (
                <>
                  <h2 className="proj-meta__h2--gap">
                    <TT k="pages.location" />
                  </h2>
                  <div className="power__items">
                    <span className="chip">{project.city}</span>
                  </div>
                </>
              )}
            </div>
          </div>

          <h2 className="h-section proj-page__rel-h">
            <TT k="pages.related" />
          </h2>
          <div className="rel-grid">
            {related(project).map((p) => (
              <Link key={p.slug} href={pagePaths.project(p.slug)[lang]} className="panel rel-card">
                <img src={p.img} alt="" loading="lazy" decoding="async" />
                <div className="rel-card__body">
                  <span className="rel-card__cats">{p.cats.map(cat).join(' • ')}</span>
                  <span className="rel-card__title">{p.t}</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="panel proj-cta">
            <span className="dots" aria-hidden="true" />
            <h2>
              <TT k="pages.ctaTitle" />
            </h2>
            <p>{t('pages.ctaText')}</p>
            <button type="button" className="btn btn--yellow" onClick={() => openQuote()}>
              <TT k="pages.ctaButton" />
            </button>
          </div>
        </div>
      </main>

      <div className="th-p v2">
        <V2Footer base={home} />
      </div>
      <div className="th-s">
        <SiteFooter base={home} />
      </div>
    </div>
  );
}
