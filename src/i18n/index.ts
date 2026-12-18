import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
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

const syncDocument = (language: string): void => {
  document.documentElement.lang = language;
  document.documentElement.dir = i18n.dir(language);
};

i18n.on('languageChanged', syncDocument);

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      [Locale.EN]: { translation: en },
      [Locale.FR]: { translation: fr },
      [Locale.AR]: { translation: ar },
    },
    fallbackLng: Locale.EN,
    supportedLngs: Object.values(Locale),
    load: 'languageOnly',
    // English is the default; only an explicit choice switches it
    detection: { order: ['querystring', 'localStorage'], caches: ['localStorage'] },
    interpolation: { escapeValue: false },
    initAsync: false,
  });

export { i18n };
