'use client';

import { useCopy, useInView, SecHead } from './util';

export default function Process() {
  const c = useCopy().process;
  const [ref, inView] = useInView({ threshold: 0.3 });

  return (
    <section id="process" className="v2-sec v2-process" aria-labelledby="v2-process-title">
      <div className="v2-wrap">
        <SecHead n="05" index={c.index} title={c.title} id="v2-process-title" />
        <ol className={`v2-process__steps${inView ? ' is-in' : ''}`} ref={ref}>
          {c.steps.map(([h, p], i) => (
            <li key={h} style={{ '--d': `${i * 140}ms` }}>
              <span className="v2-process__n" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3>{h}</h3>
              <p>{p}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
