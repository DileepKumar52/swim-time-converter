import { de } from './locales/de.ts';
import { en } from './locales/en.ts';
import { es } from './locales/es.ts';
import { fr } from './locales/fr.ts';
import { ja } from './locales/ja.ts';
import { pt } from './locales/pt.ts';
import { zh } from './locales/zh.ts';
import type { Locale } from './config.ts';
import type { TranslationDictionary } from './types.ts';

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  en,
  es,
  fr,
  de,
  pt,
  ja,
  zh,
};

export function getTranslations(locale: Locale): TranslationDictionary {
  return TRANSLATIONS[locale];
}

export * from './config.ts';
export * from './types.ts';
