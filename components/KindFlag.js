'use client';

import TT from '@/components/ThemeText';

/**
 * The one label every project card carries: what the project is (client work,
 * work at AI Bonding, own product, academic, personal or concept). One flag per
 * card, always present, so a visitor never has to guess which work was delivered.
 */
export default function KindFlag({ project }) {
  if (!project.kind) return null;
  return (
    <div className={`card__flag card__flag--kind card__flag--${project.kind}`}>
      <TT k={`proj.kinds.${project.kind}`} />
    </div>
  );
}
