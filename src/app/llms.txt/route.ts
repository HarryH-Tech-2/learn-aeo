import { LESSON_CATALOG } from "@/lib/lesson-catalog";
import { TOOLS } from "@/lib/tools";
import { blogPosts } from "@/lib/blog-posts";
import { buildLlmsTxt } from "@/lib/llms-txt";
import { GLOSSARY } from "@/lib/glossary";
import { LOCALES, translatedPostPath, translatedPosts } from "@/lib/translated-posts";

const LANGUAGE_NAME = { es: "Spanish", pt: "Brazilian Portuguese" } as const;
const translated = LOCALES.flatMap((l) =>
  translatedPosts[l].map((p) => ({ title: p.title, path: translatedPostPath(l, p.slug), excerpt: p.excerpt, language: LANGUAGE_NAME[l] }))
);

/**
 * /llms.txt — a markdown site map for AI assistants and LLM crawlers (https://llmstxt.org),
 * built from the lesson, tool, blog and glossary catalogs by src/lib/llms-txt.ts.
 */

export const dynamic = "force-static";
export const revalidate = 86400; // refresh daily

export function GET() {
  return new Response(buildLlmsTxt({ lessons: LESSON_CATALOG, tools: TOOLS, posts: blogPosts, glossary: [...GLOSSARY], translated }), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
