import type { BlogPost } from "@/lib/blog-posts";

/**
 * Spanish (Latin America) and Brazilian Portuguese versions of a few English
 * guides: a small test of demand from Latin American marketers before
 * translating the course itself. Each lives at /<locale>/blog/<slug>, linked
 * to its English original (and the other language) by hreflang.
 */
export type Locale = "es" | "pt";

/** BCP 47 tags for <html lang>, hreflang, JSON-LD inLanguage and og:locale. */
export const LOCALE_TAG: Record<Locale, string> = { es: "es-419", pt: "pt-BR" };
export const OG_LOCALE: Record<Locale, string> = { es: "es_LA", pt: "pt_BR" };

export type TranslatedPost = Omit<BlogPost, "slug" | "relatedSlugs"> & {
  locale: Locale;
  /** The localized slug: /<locale>/blog/<slug>. */
  slug: string;
  /** The English post this translates (its slug in src/lib/blog-posts.ts). */
  translationOf: string;
  /** Localized slugs of other translated posts in the same locale. */
  relatedSlugs: string[];
};

/** English slug → localized slug, per locale. The one map the routes, hreflang and tests share. */
export const TRANSLATED_SLUGS: Record<Locale, Record<string, string>> = {
  es: {
    "what-is-aeo": "que-es-aeo",
    "aeo-vs-seo-vs-geo": "aeo-vs-seo-vs-geo",
    "how-to-optimize-for-aeo": "como-optimizar-para-aeo",
    "how-chatgpt-chooses-sources": "como-elige-chatgpt-sus-fuentes",
  },
  pt: {
    "what-is-aeo": "o-que-e-aeo",
    "aeo-vs-seo-vs-geo": "aeo-vs-seo-vs-geo",
    "how-to-optimize-for-aeo": "como-otimizar-para-aeo",
    "how-chatgpt-chooses-sources": "como-o-chatgpt-escolhe-fontes",
  },
};
