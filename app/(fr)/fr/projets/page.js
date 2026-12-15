import ProjectsIndex from '@/components/ProjectsIndex';
import { buildMetadata, projectsJsonLd, JsonLd, pagePaths } from '@/lib/seo';

export const metadata = buildMetadata({
  lang: 'fr',
  paths: pagePaths.projects,
  title: 'Projets : produits IA et sites web — Aymen Jallouli, ingénieur IA full stack',
  description:
    'Produits IA (Persohap, li-fe.ai), sites livrés à des clients en France et en Tunisie, mon propre SaaS et des concepts. Chaque projet dit ce qu’il est.',
  keywords: [
    'portfolio ingénieur IA',
    'portfolio développeur full stack',
    'réalisations développeur Tunisie',
    'sites web freelance',
  ],
});

export default function Page() {
  return (
    <>
      <JsonLd data={projectsJsonLd('fr')} />
      <ProjectsIndex />
    </>
  );
}
