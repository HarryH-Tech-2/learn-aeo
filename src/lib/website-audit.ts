import type { CitabilityReport, CitabilityCheck } from "./citability";
import type { CrawlerReport } from "./crawler-report";
import { LESSON_CATALOG, lessonPath } from "./lesson-catalog";
import { absoluteUrl } from "./site";

export type AuditPage = CitabilityReport & { truncated: boolean };
export type AuditRobots = CrawlerReport & { truncated: boolean };

export function websiteAudit(page: AuditPage, robots: AuditRobots | null) {
  const search = robots?.crawlers.filter(c => c.purpose === "search") ?? [];
  const blocked = search.filter(c => !c.allowed);
  const unknown = !robots || robots.looksLikeHtml || robots.truncated || robots.verdict === "disallow-all" ||
    (robots.verdict === "allow-all" && robots.status !== 404 && robots.status !== 410);
  const access: CitabilityCheck = {
    id: "access",
    label: "AI search rules in robots.txt",
    status: unknown ? "warn" : blocked.length ? "fail" : "pass",
    detail: unknown ? "Could not confirm the rules for this page." :
      robots?.verdict === "allow-all" ? "No robots.txt file was found. No file rules restrict this page." :
      search.map(c => `${c.token} ${c.allowed ? "allowed" : "blocked"}`).join(" · "),
    fix: unknown ? "Check the response at /robots.txt and retry." :
      blocked.length ? "Review the matching rules for this path. Change them only if this content should be public." : "",
  };
  const checks = [access, ...page.checks].map(c => {
    const n = ["access", "text", "fetch"].includes(c.id) ? 2 : c.id === "schema" ? 4 : 3;
    const lesson = LESSON_CATALOG[n-1];
    return { ...c, lesson: lesson.title, path: lessonPath(lesson.id) };
  });
  const rank = { fail: 0, warn: 1, pass: 2 };
  checks.sort((a,b) => rank[a.status] - rank[b.status]);
  const passed = checks.filter(c => c.status === "pass").length;
  const note = "This checklist examines the HTML and robots.txt. It cannot predict citations or confirm indexing.";
  const text = [
    "Learn AEO website audit", page.url, `${passed} of ${checks.length} checks passed`, note,
    page.truncated ? "Partial page. Only the first MB was checked." : "",
    ...checks.map(c => [c.status.toUpperCase() + " · " + c.label, c.detail, c.fix,
      c.fix && `${c.lesson} — ${absoluteUrl(c.path)}`].filter(Boolean).join("\n")),
  ].filter(Boolean).join("\n\n");
  return { url: page.url, truncated: page.truncated, checks, passed, note, text };
}
