import { describe, it, expect } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { blogPosts, getPostBySlug } from "@/lib/blog-posts";
import { countWords } from "@/app/blog/blog-text";
import { LESSON_CATALOG } from "@/lib/lesson-catalog";
import { GLOSSARY } from "@/lib/glossary";
import { TOOLS } from "@/lib/tools";
import { guides, researchPath } from "@/lib/industry-guides";

const SLUGS = [
  "what-is-aeo",
  "aeo-vs-seo-vs-geo",
  "how-to-learn-aeo",
  "is-aeo-worth-learning",
  "best-aeo-courses",
  "how-chatgpt-chooses-sources",
  "get-cited-in-google-ai-overviews",
  "llms-txt-explained",
];
// Posts published after launch: [slug, publishedAt]
const LATER: [string, string][] = [
  ["ai-mode-click-study", "2026-11-19"],
  ["what-does-aeo-content-look-like", "2026-12-10"],
  ["how-to-optimize-for-aeo", "2026-12-10"],
  ["aeo-audit-checklist", "2026-12-17"],
  ["how-to-measure-aeo", "2026-12-17"],
];
const ALL = [...SLUGS, ...LATER.map(([s]) => s)];
const PUBLISHED: Record<string, string> = Object.fromEntries(LATER);

const sentences = (s: string) => s.split(/(?<=[.!?])\s+(?=[A-Z"(])/).filter(Boolean).length;

describe("launch blog posts", () => {
  it("has the 8 launch posts and the later ones", () => {
    expect(blogPosts.map((p) => p.slug).sort()).toEqual([...ALL].sort());
    expect(getPostBySlug("what-is-aeo")?.title).toBe("What is answer engine optimization (AEO)?");
  });

  it.each(ALL)("%s: quick answer, FAQs, sources, length, links, art, date", (slug) => {
    const p = getPostBySlug(slug)!;
    expect(p).toBeDefined();
    expect(sentences(p.quickAnswer)).toBeGreaterThanOrEqual(1);
    expect(sentences(p.quickAnswer)).toBeLessThanOrEqual(3);
    expect(p.faqs.length).toBeGreaterThanOrEqual(3);
    expect(p.sources.length).toBeGreaterThanOrEqual(3);
    for (const s of p.sources) {
      expect(s.url).toMatch(/^https:\/\//);
      expect(s.accessed).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
    expect(p.content).toMatch(/\]\(\//);
    expect(p.sources.some(source => p.content.includes(`](${source.url})`))).toBe(true);
    const n = countWords(p.content);
    expect(n, `${slug} has ${n} words`).toBeGreaterThanOrEqual(900);
    expect(n, `${slug} has ${n} words`).toBeLessThanOrEqual(2000);
    for (const r of p.relatedSlugs) expect(ALL).toContain(r);
    expect(p.relatedSlugs).not.toContain(slug);
    expect(p.image).toBe(`/blog/${slug}.webp`);
    expect(existsSync(join(process.cwd(), "public", p.image)), `${p.image} exists`).toBe(true);
    expect(p.publishedAt).toBe(PUBLISHED[slug] ?? "2026-10-28");
  });

  it("names no person as author", () => {
    for (const p of blogPosts) expect(JSON.stringify(p)).not.toMatch(/"@type":\s*"Person"|\bauthor\b:/i);
  });

  it("links internally only to pages that exist", () => {
    const ok = new Set([
      "/", "/pricing", "/course", "/aeo-certification", "/blog", "/tools", "/glossary",
      researchPath,
      ...guides.map(g => `/${g.slug}`),
      ...TOOLS.map((t) => `/tools/${t.slug}`),
      ...LESSON_CATALOG.map((l) => `/lessons/${l.id}`),
      ...GLOSSARY.map((t) => `/glossary/${t.slug}`),
      ...ALL.map((s) => `/blog/${s}`),
    ]);
    for (const p of blogPosts) {
      const text = [p.content, p.quickAnswer, ...p.faqs.map((f) => f.answer)].join("\n");
      for (const [, path] of text.matchAll(/\]\((\/[^)\s#]*)/g)) {
        const valid = /^\/worksheets\/[a-z0-9-]+\.csv$/.test(path)
          ? existsSync(join(process.cwd(), "public", path))
          : ok.has(path);
        expect(valid, `${p.slug} links ${path}`).toBe(true);
      }
    }
  });

  it("reproduces the visibility guide's worked example from the downloadable rows", () => {
    const csv = readFileSync(join(process.cwd(), "public/worksheets/ai-visibility-tracker.csv"), "utf8");
    const rows = csv.trim().split(/\r?\n/).slice(1).map(line => line.split(","));
    expect(rows).toHaveLength(6);
    const total = (col: number, sample = rows) => sample.filter(row => row[col] === "1").length;
    expect([total(6), total(7), total(8)]).toEqual([3, 2, 4]);
    expect(rows.filter(row => row[8] !== "")).toHaveLength(5);
    const unbranded = rows.filter(row => !row[1].includes("Reed Bikes"));
    expect(unbranded).toHaveLength(4);
    expect([6, 9, 10].map(col => total(col, unbranded))).toEqual([3, 2, 1]);
  });

  it("best-aeo-courses discloses that Learn AEO is ours", () => {
    expect(getPostBySlug("best-aeo-courses")!.content).toMatch(/Learn AEO is (our|ours|run by us|the course we)/i);
  });
});
