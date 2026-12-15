import { notFound } from 'next/navigation';

import ServicePage from '@/components/v2/ServicePage';
import { SERVICE_PAGES, getServicePage, servicePath } from '@/lib/services';
import { buildMetadata, serviceJsonLd, JsonLd } from '@/lib/seo';

export const generateStaticParams = () => SERVICE_PAGES.map((s) => ({ slug: s.slug.fr }));
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getServicePage('fr', slug);
  if (!s) return {};
  return buildMetadata({ lang: 'fr', paths: servicePath(s), title: s.fr.title, description: s.fr.description });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const s = getServicePage('fr', slug);
  if (!s) notFound();

  return (
    <>
      <JsonLd data={serviceJsonLd(s, 'fr')} />
      <ServicePage service={s} />
    </>
  );
}
