import createEmotionServer from '@emotion/server/create-instance';
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { Direction, directionOf, i18n, Locale, localePath } from './i18n';
import { headTags, sitemap } from './seo';
import { createDirectionCache } from './theme/direction';

export interface Page {
  lang: Locale;
  dir: Direction;
  head: string;
  styles: string;
  colorSchemeScript: string;
  app: string;
}

export const LOCALES = Object.values(Locale);

export const render = async (locale: Locale): Promise<Page> => {
  await i18n.changeLanguage(locale);
  const dir = directionOf(locale);
  const cache = createDirectionCache(dir);
  const { extractCriticalToChunks, constructStyleTagsFromChunks } = createEmotionServer(cache);
  const chunks = extractCriticalToChunks(renderToString(<App cache={cache} />));

  return {
    lang: locale,
    dir,
    head: headTags(locale),
    styles: constructStyleTagsFromChunks(chunks),
    colorSchemeScript: renderToString(<InitColorSchemeScript attribute="class" />),
    app: chunks.html,
  };
};

export { localePath, sitemap };
