'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { COPY } from '@/lib/v2';

/** The redesign's copy for the current language. */
export const useCopy = () => {
  const { lang } = useLanguage();
  return COPY[lang] || COPY.en;
};

/** `Built *right*` → "Built " + <em>right</em>, the serif italic accent. */
export const Em = ({ text }) =>
  String(text)
    .split('*')
    .map((part, i) => (i % 2 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>));

/**
 * True once the element has scrolled into view (and stays true). Reduced-motion
 * visitors and browsers without IntersectionObserver get `true` straight away.
 */
export function useInView(options = { rootMargin: '0px 0px -12% 0px', threshold: 0.12 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        setInView(true);
        io.disconnect();
      }
    }, options);
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [ref, inView];
}

/** Fades and lifts its children in once, when they enter the viewport. */
export const Rise = ({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) => {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={`v2-in${inView ? ' is-in' : ''}${className ? ` ${className}` : ''}`}
      style={delay ? { '--d': `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
};

/** The numbered section opener: folio rule, index, and the headline. */
export const SecHead = ({ n, index, title, intro, id, tone = 'paper', children }) => (
  <header className={`v2-sh v2-sh--${tone}`}>
    <p className="v2-sh__rule mono">
      <span className="v2-sh__n" aria-hidden="true">
        {n}
      </span>
      <span>{index}</span>
      <span className="v2-sh__line" aria-hidden="true" />
    </p>
    <div className="v2-sh__body">
      <h2 className="v2-sh__title" id={id}>
        <Em text={title} />
      </h2>
      {intro && <p className="v2-sh__intro">{intro}</p>}
      {children}
    </div>
  </header>
);

export const Arrow = ({ dir = 'right', size = 16 }) => {
  const d = {
    right: 'M4 12h15M13 6l6 6-6 6',
    up: 'M7 17L17 7M8 7h9v9',
    down: 'M12 4v15M6 13l6 6 6-6',
  }[dir];
  return (
    <svg className="v2-arrow" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" aria-hidden="true" focusable="false">
      <path d={d} />
    </svg>
  );
};
