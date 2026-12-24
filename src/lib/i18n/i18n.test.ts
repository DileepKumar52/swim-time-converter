import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  DEFAULT_LOCALE,
  LOCALES,
  PAGE_SLUGS,
  getAllLocalizedSitemapPaths,
  getAlternateLinks,
  localizePath,
  stripLocaleFromPath,
} from './config.ts';
import { TRANSLATIONS } from './index.ts';

function collectKeys(obj: unknown, prefix = ''): Map<string, string> {
  const out = new Map<string, string>();
  if (typeof obj === 'string') {
    out.set(prefix, obj);
    return out;
  }
  if (Array.isArray(obj)) {
    obj.forEach((item, idx) => {
      for (const [k, v] of collectKeys(item, `${prefix}[${idx}]`)) out.set(k, v);
    });
    return out;
  }
  if (obj && typeof obj === 'object') {
    for (const [key, val] of Object.entries(obj)) {
      const next = prefix ? `${prefix}.${key}` : key;
      for (const [k, v] of collectKeys(val, next)) out.set(k, v);
    }
  }
  return out;
}

/**
 * Checks object keys strictly match EN, strings are non-empty, and fixed-size arrays
 * (steps, FAQ groups, FAQ items, course rows, tips, limits, privacy/terms sections) match count.
 * Variable prose `paragraphs` arrays must be non-empty when EN has paragraphs.
 */
function checkParity(enVal: unknown, locVal: unknown, locale: string, path: string): void {
  if (typeof enVal === 'string') {
    assert.equal(typeof locVal, 'string', `Expected string at ${path} in "${locale}"`);
    assert.ok((locVal as string).trim().length > 0, `Empty string at ${path} in "${locale}"`);
    return;
  }
  if (Array.isArray(enVal)) {
    assert.ok(Array.isArray(locVal), `Expected array at ${path} in "${locale}"`);
    const locArr = locVal as unknown[];
    if (path.endsWith('.paragraphs')) {
      if (enVal.length > 0) assert.ok(locArr.length > 0, `Empty paragraphs at ${path} in "${locale}"`);
      locArr.forEach((item, idx) => checkParity(enVal[0], item, locale, `${path}[${idx}]`));
    } else {
      assert.equal(locArr.length, enVal.length, `Array length mismatch at ${path} in "${locale}"`);
      enVal.forEach((item, idx) => checkParity(item, locArr[idx], locale, `${path}[${idx}]`));
    }
    return;
  }
  if (enVal && typeof enVal === 'object') {
    assert.ok(locVal && typeof locVal === 'object', `Expected object at ${path} in "${locale}"`);
    const enObj = enVal as Record<string, unknown>;
    const locObj = locVal as Record<string, unknown>;
    for (const key of Object.keys(enObj)) {
      assert.ok(key in locObj, `Missing key "${path}.${key}" in "${locale}"`);
      checkParity(enObj[key], locObj[key], locale, path ? `${path}.${key}` : key);
    }
    for (const key of Object.keys(locObj)) {
      assert.ok(key in enObj, `Extra key "${path}.${key}" in "${locale}"`);
    }
  }
}

describe('i18n translation dictionaries', () => {
  it('contains all 7 supported locales', () => {
    assert.deepEqual([...LOCALES], ['en', 'es', 'fr', 'de', 'pt', 'ja', 'zh']);
    for (const loc of LOCALES) {
      assert.ok(TRANSLATIONS[loc], `Missing dictionary for ${loc}`);
    }
  });

  it('has complete key parity and no empty strings across all 7 languages', () => {
    for (const loc of LOCALES) {
      checkParity(TRANSLATIONS.en, TRANSLATIONS[loc], loc, '');
      const leaves = collectKeys(TRANSLATIONS[loc]);
      assert.ok(leaves.size > 150, `Expected full dictionary for "${loc}"`);
    }
  });

  it('has unique localized home titles and descriptions across all 7 languages', () => {
    const titles = new Set(LOCALES.map((l) => TRANSLATIONS[l].home.metaTitle));
    const descs = new Set(LOCALES.map((l) => TRANSLATIONS[l].home.metaDescription));
    assert.equal(titles.size, LOCALES.length);
    assert.equal(descs.size, LOCALES.length);
  });

  it('keeps French free of Spanish-typo regressions and preserves CJK scripts', () => {
    const frBlob = JSON.stringify(TRANSLATIONS.fr);
    assert.ok(!frBlob.includes('Entrenneurs'), 'Found Spanish typo "Entrenneurs" in fr');
    assert.ok(!frBlob.includes('subacuatives'), 'Found Spanish typo "subacuatives" in fr');
    assert.match(TRANSLATIONS.ja.home.heroH1, /[\u3040-\u30ff\u4e00-\u9faf]/);
    assert.match(TRANSLATIONS.zh.home.heroH1, /[\u4e00-\u9faf]/);
  });
});

describe('i18n URL helpers and SEO alternates', () => {
  it('keeps English unprefixed and prefixes non-default locales', () => {
    assert.equal(localizePath('/', 'en'), '/');
    assert.equal(localizePath('/methodology/', 'en'), '/methodology/');
    assert.equal(localizePath('/', 'es'), '/es/');
    assert.equal(localizePath('/about/', 'fr'), '/fr/about/');
    assert.equal(localizePath('/swimming-courses/', 'ja'), '/ja/swimming-courses/');
    assert.equal(localizePath('/how-it-works/', 'zh'), '/zh/how-it-works/');
  });

  it('strips locale cleanly for equivalent-page switching', () => {
    assert.deepEqual(stripLocaleFromPath('/'), { locale: 'en', basePath: '/' });
    assert.deepEqual(stripLocaleFromPath('/methodology/'), { locale: 'en', basePath: '/methodology/' });
    assert.deepEqual(stripLocaleFromPath('/es/'), { locale: 'es', basePath: '/' });
    assert.deepEqual(stripLocaleFromPath('/de/about/'), { locale: 'de', basePath: '/about/' });
    assert.deepEqual(stripLocaleFromPath('/ja/swimming-courses/'), {
      locale: 'ja',
      basePath: '/swimming-courses/',
    });
  });

  it('generates hreflang links for all 7 locales plus x-default pointing to English', () => {
    const alts = getAlternateLinks('/methodology/', 'https://swimtimeconverter.example');
    assert.equal(alts.length, LOCALES.length + 1);
    const xDefault = alts.find((a) => a.hreflang === 'x-default');
    assert.equal(xDefault?.href, 'https://swimtimeconverter.example/methodology/');
    assert.ok(alts.some((a) => a.hreflang === 'zh-Hans' && a.href.endsWith('/zh/methodology/')));
    assert.ok(alts.some((a) => a.hreflang === 'ja' && a.href.endsWith('/ja/methodology/')));
    assert.ok(alts.some((a) => a.hreflang === DEFAULT_LOCALE && a.href.endsWith('/methodology/')));
  });

  it('covers all 56 canonical localized routes in sitemap and excludes 404', () => {
    const paths = getAllLocalizedSitemapPaths();
    assert.equal(paths.length, LOCALES.length * PAGE_SLUGS.length);
    assert.equal(new Set(paths).size, paths.length);
    assert.ok(!paths.some((p) => p.includes('404')));
  });
});
