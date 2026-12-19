import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const DIST = 'dist';
const SERVER_ENTRY = join('dist-server', 'entry-server.js');

const { LOCALES, localePath, render, sitemap }: typeof import('../src/entry-server') = await import(
  pathToFileURL(join(process.cwd(), SERVER_ENTRY)).href
);

const template = await readFile(join(DIST, 'index.html'), 'utf-8');

// functions as replacers, so "$" in the content is never read as a replacement pattern
const fill = (html: string, marker: RegExp | string, content: string): string => {
  if (!html.match(marker)) throw new Error(`template marker not found: ${marker}`);
  return html.replace(marker, () => content);
};

for (const locale of LOCALES) {
  const page = await render(locale);
  let html = fill(template, '<html lang="en">', `<html lang="${page.lang}" dir="${page.dir}">`);
  html = fill(html, /<!--seo:start-->[\s\S]*<!--seo:end-->/, `${page.head}\n    ${page.styles}`);
  html = fill(html, '<!--color-scheme-script-->', page.colorSchemeScript);
  html = fill(html, '<!--ssr-outlet-->', page.app);

  if (!html.includes('id="experience"')) throw new Error(`${locale}: page has no content`);

  const file = join(DIST, localePath(locale), 'index.html');
  await mkdir(join(DIST, localePath(locale)), { recursive: true });
  await writeFile(file, html);
  console.log(`prerendered ${file} (${html.length} bytes)`);
}

await writeFile(join(DIST, 'sitemap.xml'), sitemap());
console.log('wrote dist/sitemap.xml');
