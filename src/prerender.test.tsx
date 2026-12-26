import { describe, expect, it } from 'vitest';
import { LOCALES, render, sitemap } from './entry-server';
import { Direction, Locale } from './i18n';

const SITE = 'https://oussamaabdelwahed.github.io';

const jsonLd = (head: string): Record<string, unknown> => {
  const match = /<script type="application\/ld\+json">(.*?)<\/script>/s.exec(head);
  return JSON.parse(match?.[1] ?? 'null');
};

describe('prerendered pages', () => {
  it('contains the real Arabic content, not an empty root', async () => {
    const page = await render(Locale.AR);
    expect(page.app).toContain('id="experience"');
    expect(page.app).toContain('الخبرة');
    expect(page.lang).toBe(Locale.AR);
    expect(page.dir).toBe(Direction.RTL);
  });

  it('renders French and English with their own text', async () => {
    expect((await render(Locale.FR)).app).toContain('Expérience');
    const english = await render(Locale.EN);
    expect(english.app).toContain('Experience');
    expect(english.dir).toBe(Direction.LTR);
  });

  it('gives every language its own canonical URL and links to the others', async () => {
    const { head } = await render(Locale.FR);
    expect(head).toContain(`<link rel="canonical" href="${SITE}/fr/" />`);
    expect(head).toContain(`hreflang="en" href="${SITE}/"`);
    expect(head).toContain(`hreflang="fr" href="${SITE}/fr/"`);
    expect(head).toContain(`hreflang="ar" href="${SITE}/ar/"`);
    expect(head).toContain(`hreflang="x-default" href="${SITE}/"`);
    expect((await render(Locale.EN)).head).toContain(`<link rel="canonical" href="${SITE}/" />`);
  });

  it('describes the person for search engines without exposing contact details', async () => {
    const { head } = await render(Locale.EN);
    const person = jsonLd(head);
    expect(person).toMatchObject({ '@type': 'Person', name: 'Oussama Abdelwahed' });
    expect(head).toContain(
      '<title>Oussama Abdelwahed | Forward Deployed Engineer · Senior Full-Stack &amp; GenAI</title>',
    );
    expect(head).not.toMatch(/ousabdelwahed@|\+216|tel:/);
  });

  it('inlines the styles each page needs', async () => {
    expect((await render(Locale.EN)).styles).toContain('data-emotion="mui-ltr');
    expect((await render(Locale.FR)).styles).toContain('data-emotion="mui-ltr');
    expect((await render(Locale.AR)).styles).toContain('data-emotion="mui-rtl');
  });

  it('lists every language in the sitemap', () => {
    const map = sitemap();
    expect(LOCALES).toHaveLength(3);
    [`${SITE}/`, `${SITE}/fr/`, `${SITE}/ar/`].forEach((url) =>
      expect(map).toContain(`<loc>${url}</loc>`),
    );
    expect(map).toContain('hreflang="ar"');
  });
});

describe('company in search data', () => {
  it('declares the SUARL with its tax id and city, without a street address', async () => {
    const { head } = await render(Locale.EN);
    const scripts = [
      ...head.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs),
    ].map((m) => JSON.parse(m[1]));
    const company = scripts.find((s) => s['@type'] === 'ProfessionalService');
    expect(company).toMatchObject({
      name: 'NPCP TechForge SUARL',
      taxID: '1852832F',
      address: { addressLocality: 'Ariana', addressCountry: 'TN' },
    });
    expect(JSON.stringify(company)).not.toMatch(/streetAddress/);
  });
});

describe('name in Arabic', () => {
  it('uses Arabic script on the Arabic page and keeps the Latin spelling searchable', async () => {
    const { head, app } = await render(Locale.AR);
    expect(app).toMatch(/<h1[^>]*>أسامة عبد الواحد<\/h1>/);
    expect(app).toContain('صورة شخصية لأسامة عبد الواحد');
    expect(head).toContain('<title>أسامة عبد الواحد | ');
    expect(jsonLd(head)).toMatchObject({
      name: 'أسامة عبد الواحد',
      alternateName: 'Oussama Abdelwahed',
    });
  });
});
