import createCache, { type EmotionCache } from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import { ThemeProvider } from '@mui/material/styles';
import rtlPlugin from '@mui/stylis-plugin-rtl';
import type { PropsWithChildren } from 'react';
import { useTranslation } from 'react-i18next';
import { prefixer } from 'stylis';
import { Direction, directionOf } from '../i18n';
import { createAppTheme } from './theme';

export const createDirectionCache = (direction: Direction): EmotionCache =>
  direction === Direction.RTL
    ? createCache({ key: 'mui-rtl', stylisPlugins: [prefixer, rtlPlugin] })
    : createCache({ key: 'mui-ltr' });

const browserCaches = {
  [Direction.LTR]: createDirectionCache(Direction.LTR),
  [Direction.RTL]: createDirectionCache(Direction.RTL),
};

const themes = {
  [Direction.LTR]: createAppTheme(Direction.LTR),
  [Direction.RTL]: createAppTheme(Direction.RTL),
};

// The server passes a fresh cache per page so each page collects its own styles
export const DirectionProvider = ({
  cache,
  children,
}: PropsWithChildren<{ cache?: EmotionCache }>) => {
  const { i18n } = useTranslation();
  const direction = directionOf(i18n.resolvedLanguage ?? '');

  return (
    <CacheProvider value={cache ?? browserCaches[direction]}>
      <ThemeProvider theme={themes[direction]}>{children}</ThemeProvider>
    </CacheProvider>
  );
};
