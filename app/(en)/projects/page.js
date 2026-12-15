import ProjectsIndex from '@/components/ProjectsIndex';
import { buildMetadata, projectsJsonLd, JsonLd, pagePaths } from '@/lib/seo';

export const metadata = buildMetadata({
  lang: 'en',
  paths: pagePaths.projects,
  title: 'Projects: AI products & websites — Aymen Jallouli, full stack AI engineer',
  description:
    'AI products (Persohap, li-fe.ai), websites delivered to clients in France and Tunisia, my own SaaS, and concept designs. Each project says what it is.',
  keywords: [
    'AI engineer portfolio',
    'full stack developer portfolio',
    'web developer portfolio Tunisia',
    'freelance website projects',
  ],
});

export default function Page() {
  return (
    <>
      <JsonLd data={projectsJsonLd('en')} />
      <ProjectsIndex />
    </>
  );
}
