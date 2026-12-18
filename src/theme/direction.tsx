import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import { ThemeProvider } from '@mui/material/styles';
import rtlPlugin from '@mui/stylis-plugin-rtl';
import type { PropsWithChildren } from 'react';
import { useTranslation } from 'react-i18next';
import { prefixer } from 'stylis';
import { Direction } from '../i18n';
import { createAppTheme } from './theme';

const caches = {
  [Direction.LTR]: createCache({ key: 'mui-ltr' }),
  [Direction.RTL]: createCache({ key: 'mui-rtl', stylisPlugins: [prefixer, rtlPlugin] }),
};

const themes = {
  [Direction.LTR]: createAppTheme(Direction.LTR),
  [Direction.RTL]: createAppTheme(Direction.RTL),
};

export const DirectionProvider = ({ children }: PropsWithChildren) => {
  const { i18n } = useTranslation();
  const direction =
    i18n.dir(i18n.resolvedLanguage) === Direction.RTL ? Direction.RTL : Direction.LTR;

  return (
    <CacheProvider value={caches[direction]}>
      <ThemeProvider theme={themes[direction]}>{children}</ThemeProvider>
    </CacheProvider>
  );
};
