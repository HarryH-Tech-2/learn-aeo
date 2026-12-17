// Every page's head: public pages carry a canonical and og:url to themselves, a short title and
// a 70-160 character description; private pages are noindex (Review Focus 2).
import { describe, it, expect, vi } from "vitest";
import type { Metadata } from "next";

vi.mock("@/lib/db", () => ({ prisma: {} }));
vi.mock("next-auth", () => ({ getServerSession: vi.fn() }));
vi.mock("@/lib/auth", () => ({ authOptions: {} }));
// A lesson forced to "coming soon", so the coming-soon branch stays tested once every real lesson is live.
vi.mock("@/lib/lesson-catalog", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/lesson-catalog")>();
  const LESSON_CATALOG = actual.LESSON_CATALOG.map((l) =>
    l.id === "running-an-aeo-program" ? { ...l, status: "coming-soon" as const } : l,
  );
  // the page reads lessonMeta, which closes over the real catalog, so it is swapped too
  return { ...actual, LESSON_CATALOG, lessonMeta: (id: string) => LESSON_CATALOG.find((l) => l.id === id) };
});

import { absoluteUrl } from "@/lib/site";
import { LESSON_CATALOG, lessonPath } from "@/lib/lesson-catalog";
import { GLOSSARY } from "@/lib/glossary";
import { guides, guideImage } from "@/lib/industry-guides";

type PageModule = { metadata?: Metadata; generateMetadata?: (a: { params: Promise<Record<string, string>> }) => Promise<Metadata> };

const PUBLIC: [string, string, () => Promise<PageModule>][] = [
  ["/", "home", () => import("@/app/page")],
  ["/about", "about", () => import("@/app/about/page")],
  ["/course", "course", () => import("@/app/course/page")],
  ["/aeo-certification", "AEO certification", () => import("@/app/aeo-certification/page")],
  ["/contact", "contact", () => import("@/app/contact/page")],
  ["/pricing", "pricing", () => import("@/app/pricing/page")],
  ["/get-started", "get-started", () => import("@/app/get-started/page")],
  ["/leaderboard", "leaderboard", () => import("@/app/leaderboard/page")],
  ["/privacy", "privacy", () => import("@/app/privacy/page")],
  ["/terms", "terms", () => import("@/app/terms/page")],
  ["/blog", "blog", () => import("@/app/blog/page")],
  ["/tools", "tools hub", () => import("@/app/tools/page")],
  ["/tools/aeo-website-audit", "website audit", () => import("@/app/tools/aeo-website-audit/page")],
  ["/research/repeat-ai-citations", "citation research", () => import("@/app/research/repeat-ai-citations/page")],
  ["/tools/ai-crawler-checker", "AI Crawler Checker", () => import("@/app/tools/ai-crawler-checker/page")],
  ["/tools/llms-txt-generator", "llms.txt Generator", () => import("@/app/tools/llms-txt-generator/page")],
  ["/tools/schema-generator", "Schema Generator", () => import("@/app/tools/schema-generator/page")],
  ["/tools/share-of-voice-tracker", "AI Share of Voice Tracker", () => import("@/app/tools/share-of-voice-tracker/page")],
  ["/tools/ai-bot-log-analyzer", "AI Bot Log Analyzer", () => import("@/app/tools/ai-bot-log-analyzer/page")],
  ["/tools/citability-checker", "Citability Checker", () => import("@/app/tools/citability-checker/page")],
  ["/glossary", "glossary", () => import("@/app/glossary/page")],
];

const PRIVATE: [string, () => Promise<PageModule>][] = [
  ["dashboard", () => import("@/app/dashboard/page")],
  ["account", () => import("@/app/account/page")],
  ["certificate", () => import("@/app/certificate/page")],
  ["checkout", () => import("@/app/checkout/page")],
  ["login", () => import("@/app/login/page")],
  ["admin/marketing", () => import("@/app/admin/marketing/page")],
  ["verify", () => import("@/app/verify/[code]/page")],
];

// Importing a page pulls in its whole component tree; under a full parallel run that can take seconds.
const IMPORT_TIMEOUT = 30_000;

const titleOf = (m: Metadata) => (typeof m.title === "string" ? m.title : (m.title as { absolute: string }).absolute);

function expectPublic(m: Metadata, path: string, absoluteAllowed = false) {
  expect(m.alternates?.canonical).toBe(absoluteUrl(path));
  expect((m.openGraph as { url?: string } | undefined)?.url).toBe(absoluteUrl(path));
  const title = titleOf(m);
  expect(title.length).toBeLessThanOrEqual(absoluteAllowed ? 70 : 55);
  if (!absoluteAllowed) expect(title).not.toMatch(/Learn AEO$/);
  const d = String(m.description ?? "");
  expect(d.length, `${path} description length ${d.length}`).toBeGreaterThanOrEqual(70);
  expect(d.length, `${path} description length ${d.length}`).toBeLessThanOrEqual(160);
}

describe("public page metadata", () => {
  for (const [path, name, load] of PUBLIC) {
    it(name, async () => {
      const m = (await load()).metadata!;
      expect(m, `${name} exports metadata`).toBeDefined();
      expectPublic(m, path, path === "/");
    }, IMPORT_TIMEOUT);
  }

  it("each lesson", async () => {
    const mod = (await import("@/app/lessons/[id]/page")) as unknown as PageModule;
    expect(LESSON_CATALOG.some((l) => l.status === "coming-soon"), "no coming-soon lesson to test").toBe(true);
    for (const l of LESSON_CATALOG) {
      const m = await mod.generateMetadata!({ params: Promise.resolve({ id: l.id }) });
      expectPublic(m, lessonPath(l.id));
      if (l.status === "coming-soon") expect((m.robots as { index: boolean }).index).toBe(false);
    }
  }, IMPORT_TIMEOUT);

  it("each industry guide has a canonical and its own social image", async () => {
    const mod = await import("@/app/[guide]/page");
    expect(mod.dynamicParams).toBe(false);
    expect(mod.generateStaticParams()).toEqual(guides.map(g => ({ guide: g.slug })));
    for (const g of guides) {
      const m = await mod.generateMetadata({ params: Promise.resolve({ guide: g.slug }) });
      expectPublic(m, "/" + g.slug);
      expect(m.openGraph?.images).toMatchObject([{ url: guideImage(g.slug), width: 1200, height: 630 }]);
      expect(m.twitter?.images).toContain(guideImage(g.slug));
    }
  }, IMPORT_TIMEOUT);

  it("each glossary term", async () => {
    const mod = (await import("@/app/glossary/[term]/page")) as unknown as PageModule;
    for (const t of GLOSSARY) expectPublic(await mod.generateMetadata!({ params: Promise.resolve({ term: t.slug }) }), `/glossary/${t.slug}`);
  }, IMPORT_TIMEOUT);
});

describe("404 and dynamic routes", () => {
  it("the 404 page is noindex with its own title and no inherited share image", async () => {
    const m = (await import("@/app/not-found")).metadata as Metadata;
    expect(m.title).toBe("Page not found");
    expect((m.robots as { index: boolean }).index).toBe(false);
    expect((m.openGraph as { images?: unknown } | null | undefined)?.images).toBeUndefined();
  }, IMPORT_TIMEOUT);

  it("blog posts render only known params", async () => {
    expect((await import("@/app/blog/[slug]/page")).dynamicParams).toBe(false);
  }, IMPORT_TIMEOUT);

  it("each lesson's share image has its own alt text, and an unknown lesson has no image", async () => {
    const og = await import("@/app/lessons/[id]/opengraph-image");
    const [meta] = await og.generateImageMetadata({ params: Promise.resolve({ id: "local-businesses-and-reviews" }) });
    expect(meta.alt).toBe("Learn AEO lesson 10: Local businesses and reviews in AI answers");
    await expect(og.default({ params: Promise.resolve({ id: "nope" }) })).rejects.toThrow();
  }, IMPORT_TIMEOUT);

  it("an unknown blog post title is not branded twice", async () => {
    const m = await (await import("@/app/blog/[slug]/page")).generateMetadata({ params: Promise.resolve({ slug: "nope" }) });
    expect(String(m.title)).not.toContain("Learn AEO");
  }, IMPORT_TIMEOUT);
});

describe("private page metadata", () => {
  for (const [name, load] of PRIVATE) {
    it(`${name} is noindex`, async () => {
      const m = (await load()).metadata!;
      expect((m.robots as { index: boolean }).index).toBe(false);
    }, IMPORT_TIMEOUT);
  }
});
