export const LOCALES = ['en', 'es', 'fr', 'de', 'pt', 'ja', 'zh'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export const NON_DEFAULT_LOCALES: readonly Locale[] = LOCALES.filter(
  (l): l is Exclude<Locale, 'en'> => l !== DEFAULT_LOCALE
);

export interface LocaleMeta {
  code: Locale;
  /** Native display name shown in the language selector. */
  nativeName: string;
  /** HTML lang attribute value. */
  htmlLang: string;
  /** hreflang attribute value for SEO alternate links. */
  hreflang: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: { code: 'en', nativeName: 'English', htmlLang: 'en', hreflang: 'en' },
  es: { code: 'es', nativeName: 'Español', htmlLang: 'es', hreflang: 'es' },
  fr: { code: 'fr', nativeName: 'Français', htmlLang: 'fr', hreflang: 'fr' },
  de: { code: 'de', nativeName: 'Deutsch', htmlLang: 'de', hreflang: 'de' },
  pt: { code: 'pt', nativeName: 'Português', htmlLang: 'pt', hreflang: 'pt' },
  ja: { code: 'ja', nativeName: '日本語', htmlLang: 'ja', hreflang: 'ja' },
  zh: { code: 'zh', nativeName: '简体中文', htmlLang: 'zh-Hans', hreflang: 'zh-Hans' },
};

export const PAGE_SLUGS = [
  '/',
  '/about/',
  '/how-it-works/',
  '/swimming-courses/',
  '/methodology/',
  '/contact/',
  '/privacy-policy/',
  '/terms-and-conditions/',
] as const;

export type PageSlug = (typeof PAGE_SLUGS)[number];

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/**
 * Prefixes a base route (e.g. "/", "/about/") with the locale when non-default.
 * English routes stay unprefixed ("/", "/about/").
 */
export function localizePath(basePath: string, locale: Locale): string {
  const normalized = basePath.startsWith('/') ? basePath : `/${basePath}`;
  if (locale === DEFAULT_LOCALE) return normalized;
  return normalized === '/' ? `/${locale}/` : `/${locale}${normalized}`;
}

/**
 * Extracts the locale and underlying unprefixed route from a pathname.
 */
export function stripLocaleFromPath(pathname: string): { locale: Locale; basePath: string } {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const segments = clean.split('/').filter(Boolean);
  if (segments.length > 0 && isLocale(segments[0]) && segments[0] !== DEFAULT_LOCALE) {
    const rest = segments.slice(1).join('/');
    return {
      locale: segments[0],
      basePath: rest ? `/${rest}/` : '/',
    };
  }
  return {
    locale: DEFAULT_LOCALE,
    basePath: clean === '/' ? '/' : clean.endsWith('/') ? clean : `${clean}/`,
  };
}

/**
 * Builds absolute hreflang alternate links for a given base path,
 * including x-default pointing to the English version.
 */
export function getAlternateLinks(
  basePath: string,
  siteBaseUrl: string,
  availableLocales: readonly Locale[] = LOCALES
): Array<{ hreflang: string; href: string }> {
  const base = siteBaseUrl.replace(/\/$/, '');
  const links: Array<{ hreflang: string; href: string }> = availableLocales.map((loc) => ({
    hreflang: LOCALE_META[loc].hreflang,
    href: new URL(localizePath(basePath, loc), `${base}/`).toString(),
  }));

  links.push({
    hreflang: 'x-default',
    href: new URL(localizePath(basePath, DEFAULT_LOCALE), `${base}/`).toString(),
  });

  return links;
}

/**
 * Returns every localized canonical URL path for sitemap.xml generation.
 */
export function getAllLocalizedSitemapPaths(): string[] {
  const paths: string[] = [];
  for (const locale of LOCALES) {
    for (const slug of PAGE_SLUGS) {
      paths.push(localizePath(slug, locale));
    }
  }
  return paths;
}
