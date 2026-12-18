// Schema.org JSON-LD builders: the one place structured data is shaped. Entities link by
// @id: the Organization (defined once, in the root layout), the WebSite, and the Course
// (on home and pricing). Render with <JsonLd data={...} /> (src/components/JsonLd.tsx),
// which adds @context and escapes the output.
// One Person, the author (src/lib/author.ts): defined in full on /about, referenced by @id from the
// course, lessons and posts. Learn AEO, the Organization, publishes and provides them.

import { SITE, absoluteUrl } from "./site";
import { AUTHOR } from "./author";
import { LESSON_CATALOG, TOTAL_MINUTES, lessonPath } from "./lesson-catalog";
import type { LessonMeta } from "./lesson-types";
import { PLANS, PLAN_IDS } from "./plans";
import { toolPath, type ToolMeta } from "./tools";
import type { GlossaryTerm } from "./glossary-types";

export const ORG_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;
export const COURSE_ID = `${SITE.url}/#course`;
export const AUTHOR_ID = `${SITE.url}/about#author`;

// A reference that names the Organization too: validators may not join @ids across the page's
// separate JSON-LD blocks, and Course info / Article rich results want provider.name, author.name.
const ORG_REF = { "@type": "Organization", "@id": ORG_ID, name: SITE.name, url: SITE.url };
const LANGUAGE = "en-US";
// A reference that names the author too, for the same reason as ORG_REF.
const AUTHOR_REF = { "@type": "Person", "@id": AUTHOR_ID, name: AUTHOR.name, url: AUTHOR.pageUrl };

/** The author in full, on /about (the page bylines link to). */
export function personSchema() {
  return {
    "@type": "Person",
    "@id": AUTHOR_ID,
    name: AUTHOR.name,
    url: AUTHOR.pageUrl,
    jobTitle: AUTHOR.jobTitle,
    image: absoluteUrl(AUTHOR.image),
    description: AUTHOR.bio,
    sameAs: [AUTHOR.linkedIn],
  };
}

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    url: SITE.url,
    logo: { "@type": "ImageObject", url: absoluteUrl("/icon-512.png"), width: 512, height: 512 },
    description: SITE.description,
    contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: SITE.supportEmail },
    ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE.name,
    url: SITE.url,
    publisher: ORG_REF,
    inLanguage: LANGUAGE,
  };
}

const COURSE_DESCRIPTION =
  "Online course for marketers who know SEO on answer engine optimization (AEO): how ChatGPT, Perplexity, Google AI Overviews and other AI search tools choose sources, how to let AI crawlers reach your site, and how to write passages they can cite.";

export function courseSchema() {
  return {
    "@type": "Course",
    "@id": COURSE_ID,
    name: `${SITE.name}: answer engine optimization (AEO) course`,
    description: COURSE_DESCRIPTION,
    url: absoluteUrl("/course"),
    provider: ORG_REF,
    author: AUTHOR_REF,
    inLanguage: LANGUAGE,
    isAccessibleForFree: false,
    educationalCredentialAwarded: "Learn AEO certificate of completion",
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: `PT${TOTAL_MINUTES}M`,
    },
    offers: PLAN_IDS.map((id) => ({
      "@type": "Offer",
      name: PLANS[id].name,
      // Google's Course info categories: a one-time payment is "Paid", yearly and monthly are "Subscription".
      category: PLANS[id].mode === "subscription" ? "Subscription" : "Paid",
      price: String(PLANS[id].usd),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: absoluteUrl("/pricing"),
      // A subscription price is per period, not once.
      ...(PLANS[id].mode === "subscription"
        ? {
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: String(PLANS[id].usd),
              priceCurrency: "USD",
              billingDuration: PLANS[id].interval === "year" ? "P1Y" : "P1M",
              unitCode: PLANS[id].interval === "year" ? "ANN" : "MON",
            },
          }
        : {}),
    })),
    syllabusSections: LESSON_CATALOG.filter((l) => l.status === "live").map((l) => ({
      "@type": "Syllabus",
      name: l.title,
      description: l.summary,
      url: absoluteUrl(lessonPath(l.id)),
      timeRequired: `PT${l.minutes}M`,
    })),
  };
}

export function learningResourceSchema(lesson: LessonMeta) {
  return {
    "@type": "LearningResource",
    name: lesson.title,
    description: lesson.description,
    url: absoluteUrl(lessonPath(lesson.id)),
    educationalLevel: lesson.level,
    learningResourceType: "Lesson",
    timeRequired: `PT${lesson.minutes}M`,
    inLanguage: LANGUAGE,
    isAccessibleForFree: lesson.isFree,
    isPartOf: { "@id": COURSE_ID },
    provider: ORG_REF,
    author: AUTHOR_REF,
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

/** An FAQPage tied to the page it is on: `pageUrl` is that page's absolute URL. */
export function faqSchema(faqs: { question: string; answer: string }[], pageUrl: string) {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    url: pageUrl,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export type BlogPostingInput = {
  url: string;
  title: string;
  description: string;
  /** The answer-first summary: the passage assistants and snippets can lift. */
  abstract: string;
  image: { url: string; width: number; height: number; caption: string };
  datePublished: string;
  dateModified: string;
  section: string;
  wordCount: number;
  minutes: number;
  /** BCP 47 tag; defaults to en-US. Translated posts pass es-419 or pt-BR. */
  inLanguage?: string;
  /** Overrides the default English keywords (translated posts). */
  keywords?: string[];
  /** A translated post: the English original's URL (schema.org translationOfWork). */
  translationOf?: string;
  /** An English post: the URLs of its translations (schema.org workTranslation). */
  translations?: { url: string; inLanguage: string }[];
};

const BLOG_ID = `${SITE.url}/blog#blog`;
const BLOG_NAME = "The Learn AEO Blog";

/** A full BlogPosting for the post page. Credited to the Organization. */
export function blogPostingSchema(p: BlogPostingInput) {
  return {
    "@type": "BlogPosting",
    "@id": `${p.url}#article`,
    url: p.url,
    headline: p.title,
    name: p.title,
    description: p.description,
    abstract: p.abstract,
    image: { "@type": "ImageObject", ...p.image },
    datePublished: p.datePublished,
    dateModified: p.dateModified,
    mainEntityOfPage: { "@type": "WebPage", "@id": p.url },
    author: AUTHOR_REF,
    publisher: ORG_REF,
    isPartOf: { "@type": "Blog", "@id": BLOG_ID, name: BLOG_NAME, url: absoluteUrl("/blog") },
    articleSection: p.section,
    keywords: (p.keywords ?? [p.section, "answer engine optimization", "AEO", "AI search"]).join(", "),
    wordCount: p.wordCount,
    timeRequired: `PT${p.minutes}M`,
    inLanguage: p.inLanguage ?? LANGUAGE,
    ...(p.translationOf ? { translationOfWork: { "@type": "BlogPosting", "@id": `${p.translationOf}#article`, url: p.translationOf } } : {}),
    ...(p.translations?.length
      ? { workTranslation: p.translations.map((t) => ({ "@type": "BlogPosting", "@id": `${t.url}#article`, url: t.url, inLanguage: t.inLanguage })) }
      : {}),
    isAccessibleForFree: true,
    // The quick-answer block is the passage a voice assistant should read aloud (BlogPostContent.tsx).
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["#quick-answer-text", "h1"] },
  };
}

/** The blog index: a CollectionPage whose main entity is the Blog, with a summary per post. */
export function blogCollectionSchema(o: {
  description: string;
  dateModified: string | null;
  posts: (Omit<BlogPostingInput, "image" | "minutes"> & { image: string })[];
}) {
  const url = absoluteUrl("/blog");
  return {
    "@type": "CollectionPage",
    "@id": url,
    url,
    name: `${BLOG_NAME}: Answer Engine Optimization Articles`,
    description: o.description,
    inLanguage: LANGUAGE,
    isPartOf: { "@id": WEBSITE_ID },
    ...(o.dateModified ? { dateModified: o.dateModified } : {}),
    publisher: ORG_REF,
    mainEntity: {
      "@type": "Blog",
      "@id": BLOG_ID,
      name: BLOG_NAME,
      url,
      description: o.description,
      inLanguage: LANGUAGE,
      publisher: ORG_REF,
      blogPost: o.posts.map((p) => ({
        "@type": "BlogPosting",
        "@id": `${p.url}#article`,
        url: p.url,
        mainEntityOfPage: p.url,
        headline: p.title,
        description: p.description,
        abstract: p.abstract,
        articleSection: p.section,
        wordCount: p.wordCount,
        datePublished: p.datePublished,
        dateModified: p.dateModified,
        image: p.image,
        author: ORG_REF,
        publisher: ORG_REF,
        isAccessibleForFree: true,
      })),
    },
  };
}

/** Guides and research produced by the site, with optional supporting data. */
export function resourceSchema(input: {
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  image?: { url: string; width: number; height: number; caption: string };
  sources?: string[];
  data?: { csv: string; source: string };
}) {
  const url = absoluteUrl(input.path);
  return {
    "@type": "Article",
    "@id": url + "#article",
    url,
    headline: input.headline,
    description: input.description,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    ...(input.image && { image: { "@type": "ImageObject", ...input.image } }),
    ...(input.sources && { citation: input.sources }),
    author: ORG_REF,
    publisher: ORG_REF,
    datePublished: input.datePublished,
    inLanguage: LANGUAGE,
    isAccessibleForFree: true,
    ...(input.data && {
      citation: input.data.source,
      hasPart: {
        "@type": "Dataset",
        "@id": url + "#counts",
        name: "Domain citation frequencies across 120 groups of five answers",
        description: input.description,
        creator: ORG_REF,
        isBasedOn: input.data.source,
        distribution: {
          "@type": "DataDownload",
          contentUrl: absoluteUrl(input.data.csv),
          encodingFormat: "text/csv",
        },
      },
    }),
  };
}

/** A free tool page (/tools/<slug>). */
export function webApplicationSchema(tool: ToolMeta) {
  return {
    "@type": "WebApplication",
    name: tool.name,
    description: tool.summary,
    url: absoluteUrl(toolPath(tool.slug)),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    provider: ORG_REF,
    inLanguage: LANGUAGE,
  };
}

/** An ordered list of pages, e.g. the tools on /tools. */
export function itemListSchema(name: string, items: { name: string; path: string }[]) {
  return {
    "@type": "ItemList",
    name,
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: absoluteUrl(it.path) })),
  };
}

export const GLOSSARY_ID = `${SITE.url}/glossary#terms`;

/** One glossary term (/glossary/<slug>). */
export function definedTermSchema(t: GlossaryTerm) {
  return {
    "@type": "DefinedTerm",
    "@id": `${absoluteUrl(`/glossary/${t.slug}`)}#term`,
    name: t.term,
    ...(t.aka?.length ? { alternateName: t.aka } : {}),
    description: t.definition,
    url: absoluteUrl(`/glossary/${t.slug}`),
    inDefinedTermSet: { "@id": GLOSSARY_ID },
  };
}

/** The whole glossary (/glossary). */
export function definedTermSetSchema(terms: readonly GlossaryTerm[]) {
  return {
    "@type": "DefinedTermSet",
    "@id": GLOSSARY_ID,
    name: "AEO glossary",
    url: absoluteUrl("/glossary"),
    publisher: ORG_REF,
    inLanguage: LANGUAGE,
    hasDefinedTerm: terms.map(definedTermSchema),
  };
}
