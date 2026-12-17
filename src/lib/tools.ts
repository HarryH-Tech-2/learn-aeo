// The free AEO tools catalog: slugs, names and one-line summaries, like LESSON_CATALOG for
// lessons. A tool shows as "coming soon" (no link) until its page exists and its status is live.
// Edge-safe: no imports.

export type ToolMeta = {
  slug: string;
  name: string;
  summary: string;
  /** "server" tools fetch the user's site (SSRF-guarded, rate-limited); "client" tools run in the browser. */
  kind: "server" | "client";
  status: "live" | "coming-soon";
};

export const TOOLS: readonly ToolMeta[] = [
  {
    slug: "aeo-website-audit",
    name: "AEO Website Audit",
    summary: "Check one page for AI search access, clear answers and structured data, then download a report with practical fixes.",
    kind: "server",
    status: "live",
  },
  {
    slug: "ai-crawler-checker",
    name: "AI Crawler Checker",
    summary: "Enter a domain to see which AI crawlers and AI user agents its robots.txt allows or blocks, with the lines to fix it.",
    kind: "server",
    status: "live",
  },
  {
    slug: "llms-txt-generator",
    name: "llms.txt Generator",
    summary: "Fill in a short form to build an llms.txt file in the llmstxt.org format, ready to copy or download.",
    kind: "client",
    status: "live",
  },
  {
    slug: "schema-generator",
    name: "Schema Generator",
    summary: "Build Organization, Article or Product JSON-LD, with hints that catch common mistakes.",
    kind: "client",
    status: "live",
  },
  {
    slug: "citability-checker",
    name: "Citability Checker",
    summary: "Enter a URL to see how clearly the page answers questions and backs its claims, with specific fixes.",
    kind: "server",
    status: "live",
  },
  {
    slug: "share-of-voice-tracker",
    name: "Share of Voice Tracker",
    summary: "Paste AI answers for your prompts to see how often each brand is named and cited, and your share of voice over time.",
    kind: "client",
    status: "live",
  },
  {
    slug: "ai-bot-log-analyzer",
    name: "AI Bot Log Analyzer",
    summary: "Drop in a server access log to see which AI bots visit, what they fetch and the errors they hit, without uploading it.",
    kind: "client",
    status: "live",
  },
];

export function toolPath(slug: string): string {
  return `/tools/${slug}`;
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
