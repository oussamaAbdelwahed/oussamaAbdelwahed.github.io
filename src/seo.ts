import { escape } from 'lodash-es';
import { COMPANY, PROFILE, SITE_URL } from './content/profile';
import { i18n, Locale, localePath } from './i18n';

const OG_LOCALES: Record<Locale, string> = {
  [Locale.EN]: 'en_US',
  [Locale.FR]: 'fr_FR',
  [Locale.AR]: 'ar_AR',
};

const KNOWS_ABOUT = [
  'React',
  'TypeScript',
  'Node.js',
  'NestJS',
  'PostgreSQL',
  'Generative AI',
  'RAG',
];

const ldJson = (data: object): string =>
  `<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`;

const absolute = (locale: Locale): string => `${SITE_URL}${localePath(locale)}`;

export const headTags = (locale: Locale): string => {
  const t = i18n.getFixedT(locale);
  const name = t('hero.name');
  const title = `${name} | ${t('hero.role')}`;
  const description = t('seo.description');
  const url = absolute(locale);
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    // keeps the Arabic page findable by the Latin spelling
    ...(name !== PROFILE.name && { alternateName: PROFILE.name }),
    jobTitle: t('hero.role'),
    description,
    url,
    image: `${SITE_URL}/og.jpg`,
    sameAs: [PROFILE.github, PROFILE.linkedin],
    knowsAbout: KNOWS_ABOUT,
  };
  const company = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: COMPANY.legalName,
    legalName: COMPANY.legalName,
    taxID: COMPANY.taxId,
    url: SITE_URL,
    founder: { '@type': 'Person', name: PROFILE.name },
    address: {
      '@type': 'PostalAddress',
      addressLocality: COMPANY.city,
      addressCountry: COMPANY.countryCode,
    },
  };

  return [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...Object.values(Locale).map(
      (l) => `<link rel="alternate" hreflang="${l}" href="${absolute(l)}" />`,
    ),
    `<link rel="alternate" hreflang="x-default" href="${absolute(Locale.EN)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:locale" content="${OG_LOCALES[locale]}" />`,
    `<meta property="og:image" content="${SITE_URL}/og.jpg" />`,
    ldJson(person),
    ldJson(company),
  ].join('\n    ');
};

export const sitemap = (): string => {
  const alternates = Object.values(Locale)
    .map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${absolute(l)}"/>`)
    .join('');
  const urls = Object.values(Locale)
    .map((l) => `<url><loc>${absolute(l)}</loc>${alternates}</url>`)
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
};
