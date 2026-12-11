// A translated blog post (/es/blog/<slug>, /pt/blog/<slug>). Server-rendered: the localized chrome
// lives in src/lib/translation-strings.ts, the post in src/lib/content/blog-<locale>/. The English
// post page (src/app/blog/[slug]) stays as it is; this mirrors its layout without the sign-in prompt.

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { reveal } from "@/components/reveal";
import { AUTHOR } from "@/lib/author";
import { FIRST_LESSON_PATH } from "@/lib/lesson-catalog";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { blogPostingSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import type { Source } from "@/lib/lesson-types";
import { getPostBySlug } from "@/lib/blog-posts";
import {
  LOCALES,
  getTranslatedPost,
  hreflangFor,
  translatedPostPath,
  translatedPosts,
  TRANSLATED_SLUGS,
  type Locale,
} from "@/lib/translated-posts";
import { LOCALE_TAG, OG_LOCALE } from "@/lib/translation-types";
import { UI, formatLocalDate } from "@/lib/translation-strings";
import { ArticleBody, QuickAnswer } from "@/app/blog/[slug]/PostBody";
import { countWords, extractH2s, readingMinutes, stripMarkdown, withInBodyLinks } from "@/app/blog/blog-text";

const BRAND_SUFFIX = " | Learn AEO";
const MAX_TITLE_LENGTH = 60;

/**
 * Sets <html lang> before first paint. The root layout is shared by every page and says "en";
 * Google reads the language from the text, Bing and screen readers also use the attribute,
 * and next.config.ts sends a Content-Language header for these paths as well.
 */
export function HtmlLang({ lang }: { lang: string }) {
  return <script dangerouslySetInnerHTML={{ __html: `document.documentElement.lang=${JSON.stringify(lang)};` }} />;
}

export function translatedPostMetadata(locale: Locale, slug: string): Metadata {
  const post = getTranslatedPost(locale, slug);
  if (!post) return { title: "404", robots: { index: false, follow: true } };
  const path = translatedPostPath(locale, slug);
  const title = post.metaTitle ?? post.title;
  const imageUrl = absoluteUrl(post.image);
  const base = pageMetadata({
    title,
    absoluteTitle: title.length + BRAND_SUFFIX.length > MAX_TITLE_LENGTH,
    description: post.metaDescription ?? post.excerpt,
    path,
    type: "article",
    image: imageUrl,
  });
  const otherLocales = LOCALES.filter((l) => l !== locale && TRANSLATED_SLUGS[l][post.translationOf]).map((l) => OG_LOCALE[l]);
  return {
    ...base,
    alternates: { canonical: absoluteUrl(path), languages: hreflangFor(post.translationOf) },
    openGraph: {
      ...base.openGraph,
      type: "article",
      locale: OG_LOCALE[locale],
      alternateLocale: ["en_US", ...otherLocales],
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      section: post.category,
      images: [{ url: imageUrl, width: 1024, height: 1024, alt: post.imageAlt }],
    },
  };
}

function LocalSources({ locale, sources }: { locale: Locale; sources: Source[] }) {
  const t = UI[locale];
  if (sources.length === 0) return null;
  return (
    <section aria-labelledby="fuentes" className="mt-16 pt-8 border-t border-gold-700/20">
      <h2 id="fuentes" className="font-display text-2xl md:text-3xl font-semibold text-sand-100 mb-2">
        {t.sources}
      </h2>
      <p className="font-body text-sm text-sand-500 mb-6">{t.sourcesNote}</p>
      <ol className="list-decimal pl-6 space-y-2 font-body text-sm">
        {sources.map((s) => {
          const date =
            s.date !== undefined
              ? `${s.dateKind === "updated" ? t.updated : t.published} ${formatLocalDate(locale, s.date)}`
              : `${t.checked} ${formatLocalDate(locale, s.accessed)}`;
          return (
            <li key={s.url}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener"
                hrefLang="en"
                className="text-cyan-400 underline decoration-cyan-400/40 underline-offset-4 hover:decoration-cyan-400 [overflow-wrap:anywhere]"
              >
                {s.title}
                <span className="sr-only"> {t.opensInNewTab}</span>
              </a>
              <span className="text-sand-400">
                {" "}
                · {s.publisher} · {date}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function TranslatedPostPage({ locale, slug }: { locale: Locale; slug: string }) {
  const post = getTranslatedPost(locale, slug)!;
  const t = UI[locale];
  const lang = LOCALE_TAG[locale];
  const path = translatedPostPath(locale, slug);
  const url = absoluteUrl(path);
  const english = getPostBySlug(post.translationOf);
  const englishPath = `/blog/${post.translationOf}`;
  const other = LOCALES.find((l) => l !== locale)!;
  const otherSlug = TRANSLATED_SLUGS[other][post.translationOf];
  const content = withInBodyLinks(post.content, t.inBodyLink(FIRST_LESSON_PATH));
  const headings = extractH2s(content);
  const minutes = readingMinutes(content);
  const imageUrl = absoluteUrl(post.image);

  const article = blogPostingSchema({
    url,
    title: post.title,
    description: post.excerpt,
    abstract: stripMarkdown(post.quickAnswer),
    image: { url: imageUrl, width: 1024, height: 1024, caption: post.imageAlt },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    section: post.category,
    wordCount: countWords(content),
    minutes,
    inLanguage: lang,
    keywords:
      locale === "es"
        ? [post.category, "optimización para motores de respuesta", "AEO", "SEO para IA"]
        : [post.category, "otimização para mecanismos de resposta", "AEO", "SEO para IA"],
    translationOf: absoluteUrl(englishPath),
  });
  const faq = faqSchema(
    post.faqs.map((f) => ({ question: stripMarkdown(f.question), answer: stripMarkdown(f.answer) })),
    url,
  );
  const breadcrumbs = breadcrumbSchema([
    { name: t.home, path: "/" },
    { name: "Blog", path: `/${locale}/blog` },
    { name: post.title, path },
  ]);
  const related = post.relatedSlugs
    .map((s) => getTranslatedPost(locale, s))
    .filter((p): p is NonNullable<typeof p> => !!p);

  return (
    <>
      <HtmlLang lang={lang} />
      <JsonLd data={[{ ...article, inLanguage: lang }, { ...faq, inLanguage: lang }, breadcrumbs]} />
      <main className="grain-overlay" lang={lang}>
        <Navbar />
        <article className="min-h-screen pt-24 md:pt-32 pb-20">
          <div className="max-w-5xl mx-auto px-6 lg:px-8 is-inview">
            <nav aria-label="Breadcrumb" className="reveal flex items-center gap-2 mb-6 font-body text-sm text-sand-600" style={reveal(0, { y: 0 })}>
              <Link href="/" className="hover:text-gold-400 transition-colors">
                {t.home}
              </Link>
              <span>/</span>
              <Link href={`/${locale}/blog`} className="hover:text-gold-400 transition-colors">
                Blog
              </Link>
              <span>/</span>
              <span className="text-sand-400 truncate">{post.title}</span>
            </nav>

            {/* Language versions: visible links back up the hreflang annotations */}
            <p className="reveal mb-8 font-body text-sm text-sand-500" style={reveal(0, { y: 0 })}>
              {t.translationNote}{" "}
              {english && (
                <Link href={englishPath} hrefLang="en" lang="en" className="text-gold-400 hover:text-gold-300 underline underline-offset-2">
                  {t.readInEnglish}
                </Link>
              )}
              {otherSlug && (
                <>
                  {" · "}
                  <Link
                    href={translatedPostPath(other, otherSlug)}
                    hrefLang={LOCALE_TAG[other]}
                    lang={LOCALE_TAG[other]}
                    className="text-gold-400 hover:text-gold-300 underline underline-offset-2"
                  >
                    {t.otherLanguage}
                  </Link>
                </>
              )}
            </p>

            <header className="reveal mb-10" style={reveal(0, { y: 0, dur: 0.8 })}>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <time dateTime={post.publishedAt} className="font-body text-xs text-sand-500">
                  {post.date}
                </time>
                <span className="text-sand-700">|</span>
                <span className="font-body text-xs text-sand-500">{t.minRead(minutes)}</span>
                <span className="text-sand-700">|</span>
                <span className="font-body text-xs text-sand-500">
                  {t.by}{" "}
                  <Link href={AUTHOR.path} className="hover:text-gold-400 underline underline-offset-2">
                    {AUTHOR.name}
                  </Link>
                </span>
              </div>
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-light text-sand-100 mb-6 leading-tight">{post.title}</h1>
              <p className="font-body text-lg text-sand-400 font-light leading-relaxed">{post.excerpt}</p>
            </header>

            <section
              id="quick-answer"
              className="reveal mb-10 border border-gold-500/25 bg-gold-500/5 p-6 md:p-7"
              aria-labelledby="quick-answer-heading"
              style={reveal(0.15, { y: 0, dur: 0.6 })}
            >
              <p id="quick-answer-heading" className="font-body text-[10px] tracking-[0.25em] uppercase text-gold-500 mb-3">
                {t.quickAnswer}
              </p>
              {/* #quick-answer-text is the SpeakableSpecification target in the JSON-LD */}
              <p id="quick-answer-text" className="font-body text-base md:text-lg text-sand-200 leading-relaxed">
                <QuickAnswer md={post.quickAnswer} />
              </p>
            </section>

            <div className="reveal relative mb-12" style={reveal(0.2, { y: 0, dur: 0.6 })}>
              <div className="absolute -inset-px bg-gradient-to-b from-gold-500/20 via-transparent to-gold-500/20 blur-sm" />
              <div className="relative border border-gold-700/30 overflow-hidden aspect-[16/9]">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  width={1024}
                  height={1024}
                  sizes="(max-width: 1024px) calc(100vw - 3rem), 960px"
                  className="w-full h-full object-cover"
                  priority
                  fetchPriority="high"
                />
              </div>
            </div>

            {headings.length >= 3 && (
              <nav aria-labelledby="toc-heading" className="reveal mb-12 border border-gold-700/20 bg-obsidian-light/40 p-6 md:p-7" style={reveal(0.25, { y: 0, dur: 0.6 })}>
                <p id="toc-heading" className="font-body text-[10px] tracking-[0.25em] uppercase text-gold-500 mb-4">
                  {t.inThisArticle}
                </p>
                <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                  {headings.map((h, i) => (
                    <li key={h.id} className="font-body text-sm text-sand-400 flex gap-3">
                      <span className="text-gold-600 tabular-nums shrink-0">{String(i + 1).padStart(2, "0")}</span>
                      <a href={`#${h.id}`} className="hover:text-gold-400 transition-colors">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <div className="reveal prose-ancient" style={reveal(0.3, { y: 0, dur: 0.6 })}>
              <ArticleBody md={content} />
            </div>

            {/* Native <details>: the answers are in the HTML for crawlers and work without JavaScript */}
            <section className="reveal mt-16 pt-8 border-t border-gold-700/20" aria-labelledby="faq-heading" style={reveal(0.35, { y: 0, dur: 0.6 })}>
              <h2 id="faq-heading" className="font-display text-2xl md:text-3xl font-semibold text-sand-100 mb-6">
                {t.faq}
              </h2>
              <div className="space-y-3">
                {post.faqs.map((f) => (
                  <details key={f.question} className="group border border-gold-700/15 bg-obsidian-light/50 overflow-hidden">
                    <summary className="flex items-center justify-between p-5 cursor-pointer list-none font-body text-base font-medium text-sand-200 hover:text-gold-400 transition-colors">
                      <h3 className="pr-4 font-medium">{f.question}</h3>
                      <span aria-hidden className="flex-shrink-0 text-gold-600 text-lg transition-transform duration-200 group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="px-5 pb-5 font-body text-base text-sand-400 font-light leading-relaxed">{f.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <LocalSources locale={locale} sources={post.sources} />

            {related.length > 0 && (
              <section className="reveal mt-16 pt-8 border-t border-gold-700/20" style={reveal(0.4, { y: 0 })}>
                <h2 className="font-display text-2xl font-semibold text-sand-100 mb-6">{t.related}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {related.map((r) => (
                    <Link key={r.slug} href={translatedPostPath(locale, r.slug)} className="card-ancient p-6 group block">
                      <h3 className="font-display text-lg font-semibold text-sand-100 mb-2 group-hover:text-gold-400 transition-colors">{r.title}</h3>
                      <p className="font-body text-sm text-sand-400 font-light leading-relaxed line-clamp-2">{r.excerpt}</p>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <section className="reveal mt-16 pt-8 border-t border-gold-700/20" style={reveal(0.45, { y: 0 })}>
              <div className="relative border border-gold-700/20 bg-obsidian-light/50 p-8 md:p-10 text-center">
                <h2 className="font-display text-2xl md:text-3xl font-light text-sand-100 mb-3">
                  {t.ctaTitle} <span className="text-gradient-gold font-medium">{t.ctaTitleAccent}</span>
                </h2>
                <p className="font-body text-sand-400 font-light mb-6 max-w-lg mx-auto">{t.ctaBody}</p>
                <Link href={FIRST_LESSON_PATH} hrefLang="en" className="btn-primary inline-flex justify-center text-base py-4 px-8">
                  {t.ctaButton}
                </Link>
                <p className="font-body text-xs text-sand-500 mt-4 max-w-lg mx-auto">{t.ctaFootnote}</p>
              </div>
            </section>

            <div className="reveal mt-8" style={reveal(0.5, { y: 0 })}>
              <Link href={`/${locale}/blog`} className="inline-flex items-center gap-2 font-body text-sm text-sand-400 hover:text-gold-400 transition-colors">
                {t.allPosts}
              </Link>
            </div>
          </div>
        </article>
        <Footer />
      </main>
    </>
  );
}

export function translatedStaticParams(locale: Locale) {
  return translatedPosts[locale].map((p) => ({ slug: p.slug }));
}

/** The /<locale>/blog index. */
export function translatedIndexMetadata(locale: Locale): Metadata {
  const t = UI[locale];
  const base = pageMetadata({ title: t.blogIndexMetaTitle, absoluteTitle: true, description: t.blogIndexDescription, path: `/${locale}/blog` });
  return {
    ...base,
    alternates: {
      canonical: absoluteUrl(`/${locale}/blog`),
      languages: Object.fromEntries(LOCALES.map((l) => [LOCALE_TAG[l], absoluteUrl(`/${l}/blog`)])),
    },
    openGraph: { ...base.openGraph, locale: OG_LOCALE[locale] },
  };
}

export function TranslatedIndexPage({ locale }: { locale: Locale }) {
  const t = UI[locale];
  const lang = LOCALE_TAG[locale];
  const posts = translatedPosts[locale];
  const url = absoluteUrl(`/${locale}/blog`);
  const collection = {
    "@type": "CollectionPage",
    "@id": url,
    url,
    name: t.blogIndexTitle,
    description: t.blogIndexDescription,
    inLanguage: lang,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(translatedPostPath(locale, p.slug)), name: p.title })),
    },
  };
  return (
    <>
      <HtmlLang lang={lang} />
      <JsonLd data={[collection, breadcrumbSchema([{ name: t.home, path: "/" }, { name: "Blog", path: `/${locale}/blog` }])]} />
      <main className="grain-overlay" lang={lang}>
        <Navbar />
        <section className="min-h-screen pt-24 md:pt-32 pb-20">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <h1 className="font-display text-3xl md:text-5xl font-light text-sand-100 mb-4">{t.blogIndexTitle}</h1>
            <p className="font-body text-lg text-sand-400 font-light leading-relaxed mb-12 max-w-3xl">{t.blogIndexIntro}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {posts.map((p) => (
                <Link key={p.slug} href={translatedPostPath(locale, p.slug)} className="card-ancient group block overflow-hidden">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image src={p.image} alt={p.imageAlt} width={1024} height={1024} sizes="(max-width: 768px) 100vw, 480px" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6">
                    <p className="font-body text-xs text-sand-500 mb-2">{p.category}</p>
                    <h2 className="font-display text-xl font-semibold text-sand-100 mb-2 group-hover:text-gold-400 transition-colors">{p.title}</h2>
                    <p className="font-body text-sm text-sand-400 font-light leading-relaxed">{p.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
}
