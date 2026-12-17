import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { blogPosts, getPostBySlug } from "@/lib/blog-posts";
import { countWords, withInBodyLinks } from "@/app/blog/blog-text";
import { LESSON_CATALOG, FIRST_LESSON_PATH } from "@/lib/lesson-catalog";
import { GLOSSARY } from "@/lib/glossary";
import { TOOLS } from "@/lib/tools";
import { guides, researchPath } from "@/lib/industry-guides";
import { LOCALES, TRANSLATED_SLUGS, hreflangFor, translatedPostPath, translatedPosts, translationsOf } from "@/lib/translated-posts";
import { UI } from "@/lib/translation-strings";
import { translatedSitemap } from "@/app/sitemap";
import { SITE } from "@/lib/site";

const ALL = LOCALES.flatMap((l) => translatedPosts[l].map((p) => [l, p.slug] as const));
const find = (l: (typeof LOCALES)[number], slug: string) => translatedPosts[l].find((p) => p.slug === slug)!;
// Spanish questions open with ¿, and sentences may start with an accented capital.
const sentences = (s: string) => s.split(/(?<=[.!?])\s+(?=[\p{Lu}¿¡"(])/u).filter(Boolean).length;

describe("translated posts", () => {
  it("has every post in the slug map, each translating a real English post", () => {
    for (const l of LOCALES) {
      expect(translatedPosts[l].map((p) => p.slug).sort()).toEqual(Object.values(TRANSLATED_SLUGS[l]).sort());
      for (const p of translatedPosts[l]) {
        expect(p.locale).toBe(l);
        expect(TRANSLATED_SLUGS[l][p.translationOf]).toBe(p.slug);
        expect(getPostBySlug(p.translationOf), p.translationOf).toBeDefined();
      }
    }
  });

  it.each(ALL)("%s/%s: quick answer, FAQs, sources, length, meta, art", (l, slug) => {
    const p = find(l, slug);
    const en = getPostBySlug(p.translationOf)!;
    expect(sentences(p.quickAnswer)).toBeGreaterThanOrEqual(1);
    expect(sentences(p.quickAnswer)).toBeLessThanOrEqual(3);
    expect(p.faqs.length).toBeGreaterThanOrEqual(3);
    // The same sources as the English post: a translation adds no claims.
    expect(p.sources).toEqual(en.sources);
    expect(p.content).toMatch(/\]\(\//);
    expect(p.sources.some(source => p.content.includes(`](${source.url})`))).toBe(true);
    const n = countWords(p.content);
    expect(n, `${l}/${slug} has ${n} words`).toBeGreaterThanOrEqual(900);
    // Spanish and Portuguese run 10 to 20% longer than English: compare with the original, not a fixed cap.
    const enWords = countWords(en.content);
    expect(n / enWords, `${l}/${slug} has ${n} words, English ${enWords}`).toBeGreaterThanOrEqual(0.85);
    expect(n / enWords, `${l}/${slug} has ${n} words, English ${enWords}`).toBeLessThanOrEqual(1.3);
    expect(p.metaTitle!.length, p.metaTitle).toBeLessThanOrEqual(60);
    expect(p.metaDescription!.length).toBeGreaterThanOrEqual(110);
    expect(p.metaDescription!.length).toBeLessThanOrEqual(160);
    for (const r of p.relatedSlugs) expect(Object.values(TRANSLATED_SLUGS[l])).toContain(r);
    expect(p.relatedSlugs).not.toContain(slug);
    expect(p.image).toBe(en.image);
    expect(existsSync(join(process.cwd(), "public", p.image))).toBe(true);
    expect(p.publishedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("uses no em dashes", () => {
    for (const [l, slug] of ALL) expect(JSON.stringify(find(l, slug)), `${l}/${slug}`).not.toContain("—");
  });

  it("links internally only to pages that exist", () => {
    const ok = new Set([
      "/", "/pricing", "/course", "/aeo-certification", "/blog", "/tools", "/glossary",
      researchPath,
      ...guides.map(g => `/${g.slug}`),
      ...TOOLS.map((t) => `/tools/${t.slug}`),
      ...LESSON_CATALOG.map((l) => `/lessons/${l.id}`),
      ...GLOSSARY.map((t) => `/glossary/${t.slug}`),
      ...blogPosts.map((p) => `/blog/${p.slug}`),
      ...ALL.map(([l, s]) => translatedPostPath(l, s)),
    ]);
    for (const [l, slug] of ALL) {
      const p = find(l, slug);
      const text = [p.content, p.quickAnswer, ...p.faqs.map((f) => f.answer)].join("\n");
      for (const m of text.matchAll(/\]\((\/[^)\s#]*)/g)) expect(ok.has(m[1]), `${l}/${slug} links ${m[1]}`).toBe(true);
      // An English post that has a translation is linked in that language.
      for (const en of Object.keys(TRANSLATED_SLUGS[l])) expect(text, `${l}/${slug} links /blog/${en}`).not.toContain(`](/blog/${en})`);
    }
  });

  it("puts the localized free-lesson line into the body", () => {
    for (const l of LOCALES) {
      const body = withInBodyLinks(translatedPosts[l][0].content, UI[l].inBodyLink(FIRST_LESSON_PATH));
      expect(body).toContain(`](${FIRST_LESSON_PATH})`);
      expect(body).not.toContain("Try it as you read");
    }
  });
});

describe("hreflang", () => {
  it("gives every version of a translated post the same reciprocal set, with English as x-default", () => {
    const set = hreflangFor("what-is-aeo");
    expect(set).toEqual({
      en: `${SITE.url}/blog/what-is-aeo`,
      "es-419": `${SITE.url}/es/blog/que-es-aeo`,
      "pt-BR": `${SITE.url}/pt/blog/o-que-e-aeo`,
      "x-default": `${SITE.url}/blog/what-is-aeo`,
    });
    expect(translationsOf("what-is-aeo").map((t) => t.locale)).toEqual(["es", "pt"]);
  });

  it("is empty for a post with no translation", () => {
    expect(hreflangFor("best-aeo-courses")).toEqual({});
  });
});

describe("sitemap", () => {
  it("lists each locale's index and posts, with hreflang alternates", () => {
    const entries = translatedSitemap(translatedPosts);
    expect(entries.map((e) => e.url)).toContain(`${SITE.url}/es/blog`);
    expect(entries.map((e) => e.url)).toContain(`${SITE.url}/pt/blog/o-que-e-aeo`);
    const es = entries.find((e) => e.url === `${SITE.url}/es/blog/que-es-aeo`)!;
    expect(es.alternates?.languages).toEqual(hreflangFor("what-is-aeo"));
    expect(entries).toHaveLength(LOCALES.length + ALL.length);
  });
});
