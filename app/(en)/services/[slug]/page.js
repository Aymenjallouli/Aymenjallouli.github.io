import { notFound } from 'next/navigation';

import ServicePage from '@/components/v2/ServicePage';
import { SERVICE_PAGES, getServicePage, servicePath } from '@/lib/services';
import { buildMetadata, serviceJsonLd, JsonLd } from '@/lib/seo';

export const generateStaticParams = () => SERVICE_PAGES.map((s) => ({ slug: s.slug.en }));
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getServicePage('en', slug);
  if (!s) return {};
  return buildMetadata({ lang: 'en', paths: servicePath(s), title: s.en.title, description: s.en.description });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const s = getServicePage('en', slug);
  if (!s) notFound();

  return (
    <>
      <JsonLd data={serviceJsonLd(s, 'en')} />
      <ServicePage service={s} />
    </>
  );
}
