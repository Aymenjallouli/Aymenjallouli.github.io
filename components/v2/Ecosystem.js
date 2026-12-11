'use client';

import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';

import { useLanguage } from '@/lib/LanguageContext';
import { pagePaths } from '@/lib/seo';
import { getProject } from '@/lib/projects';
import { LAYERS, NODES, LENSES } from '@/lib/v2';
import { useCopy, SecHead, Arrow } from './util';

const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));
const layerOf = Object.fromEntries(LAYERS.map((l) => [l.id, l]));

/* Links go both ways: if A lists B, B is related to A as well. */
const RELATED = (() => {
  const map = Object.fromEntries(NODES.map((n) => [n.id, new Set(n.w)]));
  NODES.forEach((n) => n.w.forEach((w) => map[w] && map[w].add(n.id)));
  return Object.fromEntries(Object.entries(map).map(([k, v]) => [k, [...v]]));
})();

const shortName = (slug) => {
  const p = getProject(slug);
  return p ? p.t.split(' — ')[0] : slug;
};

/**
 * The engineering ecosystem: five layers from the screen to the cloud, every
 * technology a button. Selecting one explains what it does in Aymen's work,
 * links the projects that use it and wires it to what it works with; the lens
 * lights up one project's whole stack instead.
 */
export default function Ecosystem() {
  const { lang, tp } = useLanguage();
  const c = useCopy().eco;
  const [sel, setSel] = useState('fastapi');
  const [lens, setLens] = useState(null);
  const [wires, setWires] = useState({ w: 0, h: 0, paths: [] });
  const mapRef = useRef(null);

  const lensSet = useMemo(() => (lens ? new Set(NODES.filter((n) => n.p.includes(lens)).map((n) => n.id)) : null), [lens]);
  const rel = useMemo(() => new Set(sel && !lens ? RELATED[sel] : []), [sel, lens]);

  const pickNode = useCallback((id) => {
    setLens(null);
    setSel(id);
  }, []);

  const pickLens = (slug) => {
    setLens(slug);
    if (!slug) setSel('fastapi');
  };

  /* Draw the wires from the selected node to the ones it works with. */
  useLayoutEffect(() => {
    const map = mapRef.current;
    if (!map) return undefined;
    const draw = () => {
      const box = map.getBoundingClientRect();
      const centre = (id) => {
        const el = map.querySelector(`[data-node="${id}"]`);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2, h: r.height };
      };
      let paths = [];
      if (sel && !lens) {
        const a = centre(sel);
        if (a) {
          paths = RELATED[sel]
            .map((id) => {
              const b = centre(id);
              if (!b) return null;
              if (Math.abs(a.y - b.y) < 4) {
                const lift = a.h * 1.1;
                return { id, d: `M${a.x} ${a.y - a.h / 2}C${a.x} ${a.y - lift},${b.x} ${b.y - lift},${b.x} ${b.y - b.h / 2}` };
              }
              const down = b.y > a.y;
              const y1 = a.y + (down ? a.h / 2 : -a.h / 2);
              const y2 = b.y + (down ? -b.h / 2 : b.h / 2);
              const my = (y1 + y2) / 2;
              return { id, d: `M${a.x} ${y1}C${a.x} ${my},${b.x} ${my},${b.x} ${y2}` };
            })
            .filter(Boolean);
        }
      }
      setWires({ w: box.width, h: box.height, paths });
    };
    draw();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(draw) : null;
    if (ro) ro.observe(map);
    window.addEventListener('resize', draw);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', draw);
    };
  }, [sel, lens]);

  const node = sel ? byId[sel] : null;
  const project = lens ? getProject(lens) : null;

  const nodeState = (n) => {
    if (lensSet) return lensSet.has(n.id) ? 'is-lit' : 'is-dim';
    if (n.id === sel) return 'is-sel';
    if (rel.has(n.id)) return 'is-rel';
    return '';
  };

  return (
    <section id="stack" className="v2-sec v2-eco" aria-labelledby="v2-eco-title">
      <div className="v2-wrap">
        <SecHead n="03" index={c.index} title={c.title} intro={c.intro} id="v2-eco-title" tone="ink" />

        <div className="v2-eco__lens" role="group" aria-label={c.lens}>
          <span className="v2-eco__lens-k mono">{c.lens}</span>
          <button type="button" aria-pressed={!lens} className={!lens ? 'is-on' : ''} onClick={() => pickLens(null)}>
            {c.all}
          </button>
          {LENSES.map((slug) => (
            <button key={slug} type="button" aria-pressed={lens === slug} className={lens === slug ? 'is-on' : ''} onClick={() => pickLens(slug)}>
              {shortName(slug)}
            </button>
          ))}
        </div>

        <div className="v2-eco__grid">
          <div className={`v2-eco__map${lens ? ' has-lens' : ''}`} ref={mapRef}>
            <svg className="v2-eco__wires" width={wires.w} height={wires.h} viewBox={`0 0 ${wires.w || 1} ${wires.h || 1}`} aria-hidden="true" focusable="false">
              {wires.paths.map((p) => (
                <path key={`${sel}-${p.id}`} d={p.d} pathLength="1" />
              ))}
            </svg>
            <span className="v2-eco__rail" aria-hidden="true">
              <i />
            </span>

            {LAYERS.map((layer) => {
              const nodes = NODES.filter((n) => n.l === layer.id);
              const hot = (lensSet && nodes.some((n) => lensSet.has(n.id))) || (node && node.l === layer.id && !lens);
              return (
                <div key={layer.id} className={`v2-eco__layer${hot ? ' is-hot' : ''}`}>
                  <div className="v2-eco__lhead">
                    <span className="v2-eco__ln mono">{layer.n}</span>
                    <h3 className="v2-eco__lname">{layer.name[lang]}</h3>
                    <p className="v2-eco__lrole">{layer.role[lang]}</p>
                  </div>
                  <ul className="v2-eco__nodes">
                    {nodes.map((n) => (
                      <li key={n.id}>
                        <button
                          type="button"
                          data-node={n.id}
                          className={`v2-eco__node ${nodeState(n)}`}
                          aria-pressed={!lens && sel === n.id}
                          onClick={() => pickNode(n.id)}
                        >
                          {n.name}
                          {n.p.length > 0 && <span className="v2-eco__count mono" aria-hidden="true">{n.p.length}</span>}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <aside className="v2-eco__panel" aria-live="polite">
            {project ? (
              <div className="v2-eco__card" key={`p-${lens}`}>
                <p className="v2-eco__meta mono">{tp(`proj.kinds.${project.kind}`)}</p>
                <h3 className="v2-eco__title">{shortName(lens)}</h3>
                <ul className="v2-eco__stack">
                  {LAYERS.map((layer) => {
                    const used = NODES.filter((n) => n.l === layer.id && n.p.includes(lens));
                    if (!used.length) return null;
                    return (
                      <li key={layer.id}>
                        <span className="mono">
                          {layer.n} {layer.name[lang]}
                        </span>
                        <span>{used.map((n) => n.name).join(', ')}</span>
                      </li>
                    );
                  })}
                </ul>
                <Link className="v2-link v2-link--light" href={pagePaths.project(lens)[lang]}>
                  {c.view} <Arrow size={14} />
                </Link>
              </div>
            ) : node ? (
              <div className="v2-eco__card" key={`n-${sel}`}>
                <p className="v2-eco__meta mono">
                  {layerOf[node.l].n} · {layerOf[node.l].name[lang]}
                </p>
                <h3 className="v2-eco__title">{node.name}</h3>
                <p className="v2-eco__desc">{node.d[lang]}</p>
                <dl className="v2-eco__dl">
                  <div>
                    <dt className="mono">{c.stage}</dt>
                    <dd>{layerOf[node.l].stage[lang]}</dd>
                  </div>
                  <div>
                    <dt className="mono">{c.usedIn}</dt>
                    <dd>
                      {node.p.length ? (
                        <ul className="v2-eco__used">
                          {node.p.map((slug) => (
                            <li key={slug}>
                              <Link href={pagePaths.project(slug)[lang]}>{shortName(slug)}</Link>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <span className="v2-eco__muted">{c.toolkit}</span>
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="mono">{c.related}</dt>
                    <dd>
                      <ul className="v2-eco__rel">
                        {RELATED[node.id].map((id) => (
                          <li key={id}>
                            <button type="button" onClick={() => pickNode(id)}>
                              {byId[id].name}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>
              </div>
            ) : (
              <p className="v2-eco__muted">{c.hint}</p>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
