// /llms.txt (https://llmstxt.org): a markdown map of the site for AI assistants. Built from the
// lesson, tool and blog catalogs, so a lesson or tool going live, or a new post, shows up here
// with no other edit. Served by src/app/llms.txt/route.ts.

import { guides, researchTitle, researchPath } from "./industry-guides";
import { AUTHOR } from "./author";
import { SITE, absoluteUrl } from "./site";
import { PLANS, formatPlanPrice } from "./plans";
import { LESSON_CATALOG, TOTAL_MINUTES, lessonPath } from "./lesson-catalog";
import type { LessonMeta } from "./lesson-types";
import { toolPath, type ToolMeta } from "./tools";

export type LlmsTxtInput = {
  lessons: readonly LessonMeta[];
  tools: readonly ToolMeta[];
  posts: { slug: string; title: string; excerpt: string }[];
  glossary: { slug: string; term: string; definition: string }[];
  /** Spanish and Portuguese versions of some articles (src/lib/translated-posts.ts). */
  translated?: { title: string; path: string; excerpt: string; language: string }[];
};

export function buildLlmsTxt({ lessons, tools, posts, glossary, translated = [] }: LlmsTxtInput): string {
  const sorted = [...lessons].sort((a, b) => a.order - b.order);
  const free = sorted.find((l) => l.isFree);
  const lifetime = `${formatPlanPrice(PLANS.lifetime, "USD")} (${formatPlanPrice(PLANS.lifetime, "GBP")})`;
  const monthly = `${formatPlanPrice(PLANS.monthly, "USD")} (${formatPlanPrice(PLANS.monthly, "GBP")})`;
  const yearly = `${formatPlanPrice(PLANS.yearly, "USD")} (${formatPlanPrice(PLANS.yearly, "GBP")})`;
  const liveTools = tools.filter((t) => t.status === "live");

  const lessonLine = (l: LessonMeta) => {
    const notes = [l.level, `${l.minutes} min`, l.isFree ? "free" : null].filter(Boolean).join(", ");
    const name = `Lesson ${l.order}: ${l.title}`;
    // Link only what a signed-out assistant can open (the sitemap's rule): a paid lesson's page is its public preview.
    if (l.status !== "live") return `- ${name} (coming soon): ${l.summary}`;
    if (!l.isFree) return `- [${name}](${absoluteUrl(lessonPath(l.id))}): ${l.summary} (${notes}, paid; the page is a public preview, see ${absoluteUrl("/pricing")})`;
    return `- [${name}](${absoluteUrl(lessonPath(l.id))}): ${l.summary} (${notes})`;
  };

  const lines: string[] = [
    `# ${SITE.name}`,
    "",
    `> An online course for marketers on answer engine optimization (AEO): how AI search tools such as Google AI Overviews, ChatGPT search and Perplexity choose the sources they cite, and what you can do so your pages are among them. The first lesson is free with a sign-in; the rest is a one-time ${formatPlanPrice(PLANS.lifetime, "USD")} lifetime purchase, ${formatPlanPrice(PLANS.yearly, "USD")} a year, or ${formatPlanPrice(PLANS.monthly, "USD")} a month.`,
    "",
    "- Format: self-paced interactive lessons. Each has short concept cards with sources, a quick check after each group, one hands-on exercise, a real-world example to take apart, and a final audit quiz.",
    `- Lessons: ${sorted.length}, roughly ${TOTAL_MINUTES} minutes in total. ${sorted.every((l) => l.status === "live") ? "All lessons are live; lifetime access includes any lessons added later." : "Lessons are being released in turn; lifetime access includes every future lesson."}`,
    `- Free: ${free ? `"${free.title}"` : "the first lesson"}, free with a Google or email sign-in.`,
    `- Price: one-time ${lifetime} for lifetime access, ${yearly} a year, or ${monthly} a month. 14-day money-back guarantee.`,
    `- Author: ${AUTHOR.name} (${AUTHOR.linkedIn})`,
    "- Audience: marketers who already know SEO basics.",
    "",
    "## Course",
    "",
    ...sorted.map(lessonLine),
    "",
    "## Industry guides and research",
    "",
    ...guides.map(g => `- [AEO for ${g.audience}](${absoluteUrl("/" + g.slug)}): ${g.summary}`),
    `- [${researchTitle}](${absoluteUrl(researchPath)}): Repeat citations across 600 answers in a public dataset.`,
    "",
  ];

  if (liveTools.length) {
    lines.push(
      "## Free tools",
      "",
      ...liveTools.map((t) => `- [${t.name}](${absoluteUrl(toolPath(t.slug))}): ${t.summary}`),
      `- [All free tools](${absoluteUrl("/tools")})`,
      ""
    );
  }

  if (posts.length) {
    lines.push("## Articles", "", ...posts.map((p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${p.excerpt}`), "");
  }

  if (translated.length) {
    lines.push(
      "## Articles in Spanish and Portuguese",
      "",
      ...translated.map((p) => `- [${p.title}](${absoluteUrl(p.path)}) (${p.language}): ${p.excerpt}`),
      ""
    );
  }

  if (glossary.length) {
    lines.push("## Glossary", "", ...glossary.map((g) => `- [${g.term}](${absoluteUrl(`/glossary/${g.slug}`)}): ${g.definition}`), "");
  }

  lines.push(
    "## Key pages",
    "",
    `- [Get started with the free lesson](${absoluteUrl("/get-started")})`,
    `- [The course](${absoluteUrl("/course")}): the ${LESSON_CATALOG.length} lessons, who the course is for and how a lesson works`,
    `- [AEO certification](${absoluteUrl("/aeo-certification")}): how to earn the Learn AEO certificate, how it is verified, and what it does and doesn't prove`,
    `- [Pricing](${absoluteUrl("/pricing")}): lifetime, yearly or monthly access, and what is included`,
    `- [About](${absoluteUrl("/about")}): what the course is and how its lessons are sourced`,
    `- [Contact](${absoluteUrl("/contact")})`,
    "",
    "## Optional",
    "",
    `- [Sitemap](${absoluteUrl("/sitemap.xml")})`,
    `- [Privacy policy](${absoluteUrl("/privacy")})`,
    `- [Terms of service](${absoluteUrl("/terms")})`,
    ""
  );

  return lines.join("\n");
}
