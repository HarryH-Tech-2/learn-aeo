// The free AEO tools catalog: slugs, names and one-line summaries, like LESSON_CATALOG for
// lessons. A tool shows as "coming soon" (no link) until its page exists and its status is live.
// Edge-safe: no imports.

export type ToolMeta = {
  slug: string;
  name: string;
  summary: string;
  lessonId: string;
  /** An optional activity learners can do alongside the graded exercise. */
  practice?: string;
  advanced?: boolean;
  /** "server" tools fetch the user's site (SSRF-guarded, rate-limited); "client" tools run in the browser. */
  kind: "server" | "client";
  status: "live" | "coming-soon";
};

export const TOOLS: readonly ToolMeta[] = [
  {
    slug: "aeo-website-audit",
    name: "AEO Website Audit",
    lessonId: "how-answer-engines-choose-sources",
    practice: "Pick a public page on your site and write down one question it should answer. Run the audit, then highlight the sentence you would cite. If you can’t find one, draft it.",
    summary: "Check one page for AI search access, clear answers and structured data, then download a report with practical fixes.",
    kind: "server",
    status: "live",
  },
  {
    slug: "ai-crawler-checker",
    name: "AI Crawler Checker",
    lessonId: "make-your-site-reachable-by-ai",
    practice: "Check your domain and compare the rules for OAI-SearchBot and GPTBot. Write down which rule controls search access and whether it matches your intent.",
    summary: "Enter a domain to see which AI crawlers and AI user agents its robots.txt allows or blocks, with the lines to fix it.",
    kind: "server",
    status: "live",
  },
  {
    slug: "citability-checker",
    name: "Citability Checker",
    lessonId: "writing-citable-content",
    practice: "Check a guide on your site. Read the opening passage on its own, then rewrite it so the first sentence answers the main question and the next gives evidence.",
    summary: "Enter a URL to see how clearly the page answers questions and backs its claims, with specific fixes.",
    kind: "server",
    status: "live",
  },
  {
    slug: "schema-generator",
    name: "Schema Generator",
    lessonId: "structured-data-and-entities",
    practice: "Choose an article on your site. Generate Article markup using its headline, author and publication date. Compare each field with what a reader can see on the page.",
    summary: "Build Organization, Article or Product JSON-LD, with hints that catch common mistakes.",
    kind: "client",
    status: "live",
  },
  {
    slug: "share-of-voice-tracker",
    name: "Share of Voice Tracker",
    lessonId: "measuring-ai-visibility",
    practice: "Track your brand and a competitor. Ask three platforms the same buyer question. Paste each answer with its source links. Compare how often your brand gets a mention with how often it earns a citation.",
    summary: "Paste AI answers for your prompts to see how often each brand is named and cited, and your share of voice over time.",
    kind: "client",
    status: "live",
  },
  {
    slug: "ai-bot-log-analyzer",
    name: "AI Bot Log Analyzer",
    lessonId: "measuring-ai-visibility",
    advanced: true,
    practice: "If you have access to your site’s server logs, inspect a sample. Pick one reported bot, find a URL it requested and check the response code. How would you verify the bot’s identity?",
    summary: "Drop in a server access log to see which AI bots visit, what they fetch and the errors they hit, without uploading it.",
    kind: "client",
    status: "live",
  },
  {
    slug: "llms-txt-generator",
    name: "llms.txt Generator",
    lessonId: "make-your-site-reachable-by-ai",
    summary: "Fill in a short form to build an llms.txt file in the llmstxt.org format, ready to copy or download.",
    kind: "client",
    status: "live",
  },
];

export function toolPath(slug: string): string {
  return `/tools/${slug}`;
}

export function practiceTools(lessonId: string) {
  return TOOLS.filter((tool) => tool.status === "live" && tool.lessonId === lessonId && tool.practice);
}

/** Further reading for each tool page: glossary terms and blog posts that explain what it checks (paths). */
export const TOOL_RELATED: Readonly<Record<string, readonly string[]>> = {
  "aeo-website-audit": ["/glossary/robots-txt", "/glossary/structured-data", "/blog/how-to-optimize-for-aeo"],
  "ai-crawler-checker": [
    "/glossary/robots-txt",
    "/glossary/gptbot",
    "/glossary/oai-searchbot",
    "/glossary/claudebot",
    "/glossary/perplexitybot",
    "/glossary/google-extended",
    "/blog/how-chatgpt-chooses-sources",
  ],
  "llms-txt-generator": ["/glossary/llms-txt", "/blog/llms-txt-explained", "/glossary/robots-txt", "/blog/what-is-aeo"],
  "schema-generator": ["/glossary/structured-data", "/glossary/json-ld", "/glossary/entity", "/glossary/same-as", "/glossary/knowledge-graph"],
  "citability-checker": [
    "/glossary/passage-ranking",
    "/glossary/citation",
    "/glossary/e-e-a-t",
    "/blog/get-cited-in-google-ai-overviews",
    "/blog/how-chatgpt-chooses-sources",
  ],
  "ai-bot-log-analyzer": ["/glossary/gptbot", "/glossary/claudebot", "/glossary/perplexitybot", "/glossary/oai-searchbot", "/glossary/robots-txt"],
  "share-of-voice-tracker": ["/glossary/ai-share-of-voice", "/glossary/brand-mention", "/glossary/citation", "/blog/how-chatgpt-chooses-sources"],
};
