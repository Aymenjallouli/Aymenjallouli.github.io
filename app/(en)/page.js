import HomePage from '@/components/HomePage';
import { buildMetadata, homeJsonLd, JsonLd, pagePaths } from '@/lib/seo';

export const metadata = buildMetadata({
  lang: 'en',
  paths: pagePaths.home,
  title: 'Aymen Jallouli — Senior Full Stack AI Engineer, Freelance in Tunis',
  description:
    'Senior Full Stack AI Engineer in Tunis: LLM integration, React, TypeScript, Python (FastAPI) and AWS. AI products at Persohap (Berlin) and freelance sites, from scoping to production.',
  keywords: [
    'Aymen Jallouli',
    'full stack AI engineer',
    'AI integration engineer',
    'full stack developer Tunisia',
    'freelance web developer Tunis',
    'software engineer Tunisia',
    'React developer Tunisia',
    'DevOps freelance Tunisia',
    'hire full stack developer',
  ],
});

export default function Page() {
  return (
    <>
      <JsonLd data={homeJsonLd('en')} />
      <HomePage />
    </>
  );
}
