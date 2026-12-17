import { describe, expect, it } from "vitest";
import { analyzeCitability } from "@/lib/citability";
import { websiteAudit } from "@/lib/website-audit";
import { buildCrawlerReport } from "@/lib/crawler-report";
import { results, summarize } from "@/lib/repeat-citations";
import { guideImage, guides, researchPath } from "@/lib/industry-guides";
import { guideBodies } from "@/lib/industry-guide-content";
import { existsSync } from "node:fs";
import { TOOLS } from "@/lib/tools";
import { LESSON_CATALOG } from "@/lib/lesson-catalog";
import { absoluteUrl } from "@/lib/site";
import sitemap from "@/app/sitemap";

describe("website audit", () => {
  const page = { ...analyzeCitability("<h1>Page title</h1>", "https://example.com/post"), truncated: true };
  const robots = { ...buildCrawlerReport({host: "example.com", path: "/post", fetched: {
    status: 200, text: "User-agent: OAI-SearchBot\nDisallow: /post",
  }}), truncated: false };
  it("prioritizes blockers and links each fix to its lesson in the report", () => {
    const report = websiteAudit(page, robots);
    expect(report.checks[0]).toMatchObject({id: "access", status: "fail"});
    expect(report.text).toContain("OAI-SearchBot blocked");
    expect(report.text).toContain("Partial page");
    for (const c of report.checks.filter(c => c.fix)) expect(report.text).toContain(absoluteUrl(c.path));
  });
  it("does not assume permission when the crawler check is inconclusive", () => {
    for (const result of [null, { ...robots, truncated: true }, { ...robots, looksLikeHtml: true }]) {
      expect(websiteAudit(page, result).checks.find(c => c.id === "access")?.status).toBe("warn");
    }
  });
});

describe("public resources", () => {
  it("links every guide to tools and lessons and includes it in the sitemap", () => {
    const paths = sitemap().map(e => e.url);
    expect(paths).toContain(absoluteUrl(researchPath));
    for (const g of guides) {
      const entry = sitemap().find(e => e.url === absoluteUrl("/" + g.slug));
      expect(entry?.images).toEqual([absoluteUrl(guideImage(g.slug))]);
      for (const small of [true, false]) expect(existsSync("public" + guideImage(g.slug, small))).toBe(true);
      const body = guideBodies[g.slug];
      expect(body.related).not.toBe(g.slug);
      expect(paths).toContain(absoluteUrl("/" + body.related));
      expect(new Set(body.tests.map(([prompt]) => prompt)).size).toBe(3);
      expect(new Set(body.faq.map(f => f.question)).size).toBe(3);
      expect(TOOLS.some(t => t.slug === g.tool && t.status === "live")).toBe(true);
      for (const order of g.lessons) expect(LESSON_CATALOG[order - 1].status).toBe("live");
    }
    for (const lesson of LESSON_CATALOG) {
      const entry = sitemap().find(e => e.url === absoluteUrl("/lessons/" + lesson.id));
      expect(+new Date(entry!.lastModified!)).toBeGreaterThanOrEqual(Date.parse("2026-12-17"));
    }
  });
  it("preserves five-run groups and published counts from the source analysis", () => {
    expect(new Set(results.map(r => [r.platform, r.topic, r.variant].join("/"))).size).toBe(120);
    expect(summarize()).toEqual({total: 3666, empty: 34, counts: [2266, 622, 359, 221, 198]});
  });
});
