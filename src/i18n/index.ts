import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { ar } from './ar';
import { en } from './en';
import { fr } from './fr';

export enum Locale {
  EN = 'en',
  FR = 'fr',
  AR = 'ar',
}

export enum Direction {
  LTR = 'ltr',
  RTL = 'rtl',
}

declare module 'i18next' {
  interface CustomTypeOptions {
    resources: { translation: typeof en };
  }
}

// English lives at the root, the other languages under their code
export const localePath = (locale: Locale): string => (locale === Locale.EN ? '/' : `/${locale}/`);

export const localeFromPath = (pathname: string): Locale =>
  Object.values(Locale).find(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  ) ?? Locale.EN;

export const directionOf = (locale: string): Direction =>
  i18n.dir(locale) === Direction.RTL ? Direction.RTL : Direction.LTR;

const syncDocument = (language: string): void => {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = language;
  document.documentElement.dir = directionOf(language);
};

i18n.on('languageChanged', syncDocument);

void i18n.use(initReactI18next).init({
  resources: {
    [Locale.EN]: { translation: en },
    [Locale.FR]: { translation: fr },
    [Locale.AR]: { translation: ar },
  },
  lng: typeof window === 'undefined' ? Locale.EN : localeFromPath(window.location.pathname),
  fallbackLng: Locale.EN,
  supportedLngs: Object.values(Locale),
  load: 'languageOnly',
  interpolation: { escapeValue: false },
  initAsync: false,
});

export { i18n };
