import { absoluteUrl } from "./site";
import { LOCALE_TAG, TRANSLATED_SLUGS, type Locale, type TranslatedPost } from "./translation-types";
import { post as es_queEsAeo } from "./content/blog-es/que-es-aeo";
import { post as es_aeoVsSeoVsGeo } from "./content/blog-es/aeo-vs-seo-vs-geo";
import { post as es_comoOptimizar } from "./content/blog-es/como-optimizar-para-aeo";
import { post as es_comoEligeChatgpt } from "./content/blog-es/como-elige-chatgpt-sus-fuentes";
import { post as pt_oQueEAeo } from "./content/blog-pt/o-que-e-aeo";
import { post as pt_aeoVsSeoVsGeo } from "./content/blog-pt/aeo-vs-seo-vs-geo";
import { post as pt_comoOtimizar } from "./content/blog-pt/como-otimizar-para-aeo";
import { post as pt_comoOChatgptEscolhe } from "./content/blog-pt/como-o-chatgpt-escolhe-fontes";

export { LOCALE_TAG, TRANSLATED_SLUGS, type Locale, type TranslatedPost };
export const LOCALES: readonly Locale[] = ["es", "pt"];

export const translatedPosts: Record<Locale, TranslatedPost[]> = {
  es: [es_queEsAeo, es_aeoVsSeoVsGeo, es_comoOptimizar, es_comoEligeChatgpt],
  pt: [pt_oQueEAeo, pt_aeoVsSeoVsGeo, pt_comoOtimizar, pt_comoOChatgptEscolhe],
};

export function getTranslatedPost(locale: Locale, slug: string): TranslatedPost | undefined {
  return translatedPosts[locale].find((p) => p.slug === slug);
}

export function translatedPostPath(locale: Locale, slug: string): string {
  return `/${locale}/blog/${slug}`;
}

/** The translations of an English post, one per locale that has it. */
export function translationsOf(englishSlug: string): { locale: Locale; path: string; url: string }[] {
  return LOCALES.flatMap((locale) => {
    const slug = TRANSLATED_SLUGS[locale][englishSlug];
    return slug ? [{ locale, path: translatedPostPath(locale, slug), url: absoluteUrl(translatedPostPath(locale, slug)) }] : [];
  });
}

/**
 * hreflang for every version of an English post (English, its translations and x-default = English),
 * or {} when it has none. The same set goes on each version, so the links are reciprocal.
 */
export function hreflangFor(englishSlug: string): Record<string, string> {
  const translations = translationsOf(englishSlug);
  if (translations.length === 0) return {};
  const english = absoluteUrl(`/blog/${englishSlug}`);
  return {
    en: english,
    ...Object.fromEntries(translations.map((t) => [LOCALE_TAG[t.locale], t.url])),
    "x-default": english,
  };
}
