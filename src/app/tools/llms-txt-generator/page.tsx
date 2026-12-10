import type { Metadata } from "next";
import Link from "next/link";
import ToolPage, { type ToolFaq } from "@/components/tools/ToolPage";
import LlmsGenerator from "./LlmsGenerator";
import { pageMetadata } from "@/lib/seo";
import { TOOLS } from "@/lib/tools";

const TOOL = TOOLS.find((t) => t.slug === "llms-txt-generator")!;

export const metadata: Metadata = pageMetadata({
  title: "llms.txt Generator: create an llms.txt file free",
  description:
    "Free llms.txt generator: fill in a short form to create an llms.txt file in the llmstxt.org format, with an example and a how-to. Runs in your browser.",
  path: "/tools/llms-txt-generator",
});

const EXAMPLE = `# Example Analytics

> Example Analytics is a web analytics tool for small online stores. Plans start with a free tier.

## Product

- [Features](https://www.example.com/features.md): what the tool tracks and reports
- [Pricing](https://www.example.com/pricing.md): plans, limits and billing

## Help

- [Install guide](https://www.example.com/help/install.md): adding the tracking script to your store

## Optional

- [Changelog](https://www.example.com/changelog.md): release notes`;

// Facts from https://llmstxt.org/ (published 2024-09-03, modified 2026-08-10) and Google's "AI
// features and your website" (updated 2025-12-10), both checked 2026-10-28.
const FAQS: ToolFaq[] = [
  {
    question: "What is llms.txt?",
    answer:
      "A proposal, published by Jeremy Howard on llmstxt.org in September 2024, for a markdown file at /llms.txt that gives language models a short summary of a site and links to its most useful pages.",
  },
  {
    question: "Do Google, ChatGPT or Perplexity read it?",
    answer:
      "None of them documents doing so. Google's guidance on AI features says you don't need to create new machine readable files, AI text files, or markup to appear in them. Treat llms.txt as a low-cost extra, not a ranking lever.",
  },
  {
    question: "Where do I put the file?",
    answer:
      "At the root of your site, as /llms.txt. The proposal also allows a file at a subpath, such as /docs/llms.txt, which covers the pages under that path.",
  },
  {
    question: "Is llms.txt the same as robots.txt?",
    answer:
      "No. robots.txt tells crawlers what they may fetch; llms.txt is a short guide to your best pages. The proposal says the two have different purposes. Leaving a page out of llms.txt doesn't block any crawler from it.",
  },
  {
    question: "Does llms.txt help SEO or AI citations?",
    answer:
      "There's no documented effect. As of October 28, 2026, the Google, OpenAI and Anthropic crawler and AI-feature pages we checked don't say they read other sites' llms.txt files to crawl, rank or cite them.",
  },
  {
    question: "Who publishes an llms.txt file?",
    answer:
      "Mostly developer-focused companies, for their own documentation. llmstxt.org lists OpenAI, Anthropic and Google's Gemini API docs among its examples.",
  },
  {
    question: "What goes in the Optional section?",
    answer:
      "Secondary links. By the proposal's convention, a tool that needs a shorter context can skip everything listed under Optional.",
  },
  {
    question: "Is my draft sent anywhere?",
    answer: "No. The generator runs in your browser and keeps your draft in this browser's local storage only.",
  },
];

export default function LlmsTxtGeneratorPage() {
  return (
    <ToolPage
      tool={TOOL}
      faqs={FAQS}
      intro={
        <>
          <p>
            Fill in your site&rsquo;s name, a one-paragraph summary and the pages that matter, and get an llms.txt file in the format the
            llmstxt.org proposal describes. Copy it or download it, then upload it to the root of your site.
          </p>
          <p className="text-base text-sand-400">
            No major AI search tool documents reading llms.txt yet, so do this after the basics: crawlers allowed (try the{" "}
            <Link href="/tools/ai-crawler-checker" className="text-cyan-400 underline underline-offset-2">AI Crawler Checker</Link>) and
            pages that answer questions clearly.
          </p>
        </>
      }
      howItWorks={
        <>
          <p>
            The file follows the order in the{" "}
            <a href="https://llmstxt.org/" className="text-cyan-400 underline underline-offset-2">llmstxt.org</a> proposal: an H1 with the
            name (the only required part), a blockquote summary, optional detail paragraphs, then H2 sections that list links as{" "}
            <code>- [name](url): notes</code>. Links under &ldquo;Optional&rdquo; go last.
          </p>
          <p>
            Empty sections and links are left out, line breaks in one-line fields are joined, and square brackets in link titles are
            escaped so the markdown stays valid. Everything happens in your browser.
          </p>
          <h2 className="font-display text-2xl font-bold text-sand-100 pt-4">How to create an llms.txt file</h2>
          <ol className="list-decimal pl-6 space-y-2">
            <li>Enter your site or product name. It becomes the H1, the only part the proposal requires.</li>
            <li>Write a one- or two-sentence summary of what the site is and who it serves. It becomes the blockquote.</li>
            <li>Add your key pages in sections such as Docs, Products or Help, each with a plain note. Put nice-to-have pages under Optional.</li>
            <li>Copy or download the file and upload it to the root of your site, so it loads at <code>yoursite.com/llms.txt</code>.</li>
            <li>Open that URL in a browser to check it is live, and update the file when your key pages change.</li>
          </ol>
          <h2 className="font-display text-2xl font-bold text-sand-100 pt-4">An llms.txt example</h2>
          <p>A short made-up file for a marketing site, so you can see the shape the generator produces:</p>
          <pre className="overflow-x-auto rounded-lg border border-gold-700/20 bg-obsidian p-4 text-sm text-sand-200">
            <code>{EXAMPLE}</code>
          </pre>
          <p>
            One H1, a blockquote, H2 sections of links with notes, and Optional last. For the full background, including which AI
            tools say they read the file, read{" "}
            <Link href="/blog/llms-txt-explained" className="text-cyan-400 underline underline-offset-2">llms.txt explained</Link>{" "}
            or the <Link href="/glossary/llms-txt" className="text-cyan-400 underline underline-offset-2">glossary entry</Link>.
          </p>
          <p>
            Lesson 2,{" "}
            <Link href="/lessons/make-your-site-reachable-by-ai" className="text-cyan-400 underline underline-offset-2">Make your site reachable by AI</Link>,
            covers llms.txt alongside robots.txt, sitemaps and IndexNow.
          </p>
        </>
      }
    >
      <LlmsGenerator />
    </ToolPage>
  );
}
