'use client';

import { useEffect, useState } from 'react';

import { DELIVERED_COUNT } from '@/lib/projects';
import { useCopy, useInView } from './util';

/** Counts the first number in `value` up from zero once visible. */
function Count({ value, run }) {
  const m = value.match(/^(\D*)(\d+)(.*)$/);
  const target = m ? Number(m[2]) : 0;
  const [n, setN] = useState(target);

  useEffect(() => {
    if (!m || !run) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const t0 = performance.now();
    const dur = 1100;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    setN(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, target]);

  if (!m) return value;
  return (
    <>
      {m[1]}
      {n}
      {m[3]}
    </>
  );
}

export default function Proof() {
  const c = useCopy().proof;
  const [ref, inView] = useInView({ threshold: 0.35 });

  return (
    <section className="v2-proof" aria-label={c.label}>
      <div className="v2-wrap">
        <dl className={`v2-proof__grid v2-in${inView ? ' is-in' : ''}`} ref={ref}>
          {c.items.map((it, i) => {
            const value = it.n === 'DELIVERED' ? String(DELIVERED_COUNT) : it.n;
            return (
              <div key={it.k} className="v2-proof__cell" style={{ '--d': `${i * 90}ms` }}>
                <dt className="v2-proof__k">{it.k}</dt>
                <dd className="v2-proof__n">
                  <span aria-hidden="true">
                    <Count value={value} run={inView} />
                  </span>
                  <span className="sr-only">{value}</span>
                </dd>
                <dd className="v2-proof__d">{it.d}</dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
