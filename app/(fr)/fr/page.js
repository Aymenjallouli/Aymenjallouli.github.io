import HomePage from '@/components/HomePage';
import { buildMetadata, homeJsonLd, JsonLd, pagePaths } from '@/lib/seo';

export const metadata = buildMetadata({
  lang: 'fr',
  paths: pagePaths.home,
  title: 'Aymen Jallouli — Ingénieur IA Full Stack Senior, freelance à Tunis',
  description:
    'Ingénieur IA full stack senior à Tunis : intégration LLM, React, TypeScript, Python (FastAPI) et AWS. Produits IA chez Persohap (Berlin) et sites freelance, du cadrage à la production.',
  keywords: [
    'Aymen Jallouli',
    'ingénieur IA full stack',
    'intégration IA',
    'développeur full stack Tunisie',
    'développeur freelance Tunis',
    'ingénieur logiciel Tunisie',
    'développeur React Tunisie',
    'création site vitrine Tunisie',
    'DevOps freelance Tunis',
  ],
});

export default function Page() {
  return (
    <>
      <JsonLd data={homeJsonLd('fr')} />
      <HomePage />
    </>
  );
}
