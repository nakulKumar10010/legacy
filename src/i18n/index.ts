// src/i18n/index.ts
import { en } from './en';
import { hi } from './hi';
import { siteConfig } from '../data/siteConfig';

export type Language = 'en' | 'hi';

export const translations = {
  en,
  hi,
};

export function getTranslation(lang: Language = siteConfig.defaultLanguage as Language) {
  return translations[lang] || translations.en;
}
