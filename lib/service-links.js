/**
 * Names and addresses of the service pages. Kept apart from services.js so the
 * footer and the home page can link to them without loading all their text.
 */
export const SERVICE_LINKS = [
  { id: 'ai', slug: { en: 'ai-integration', fr: 'integration-ia' }, nav: { en: 'AI integration', fr: 'Intégration IA' } },
  { id: 'website', slug: { en: 'website-creation', fr: 'creation-site-web' }, nav: { en: 'Website creation', fr: 'Création de site web' } },
  { id: 'redesign', slug: { en: 'website-redesign', fr: 'refonte-site-web' }, nav: { en: 'Website redesign', fr: 'Refonte de site web' } },
  { id: 'developer', slug: { en: 'full-stack-developer', fr: 'developpeur-full-stack-freelance' }, nav: { en: 'Full stack developer', fr: 'Développeur full stack' } },
];

export const servicePath = (s) => ({ en: `/services/${s.slug.en}`, fr: `/fr/services/${s.slug.fr}` });
