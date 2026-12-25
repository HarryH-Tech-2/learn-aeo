import { describe, expect, it, vi } from "vitest";

// Review Focus 4: the headline, subline and CTA are in the server HTML, visible without JS.
vi.mock("next-auth/react", () => ({ useSession: () => ({ data: null, status: "unauthenticated" }) }));
vi.mock("@/components/AuthModal", () => ({ useAuthModal: () => ({ openAuthModal: vi.fn() }) }));

import { renderToStaticMarkup } from "react-dom/server";
import HeroSection from "@/components/HeroSection";
import { LESSON_CATALOG, courseParts } from "@/lib/lesson-catalog";

describe("HeroSection server render", () => {
  const html = renderToStaticMarkup(<HeroSection />);

  it.each(["globe", "path", "answer"] as const)("uses the full course headline in the %s hero", (variant) => {
    const h1 = renderToStaticMarkup(<HeroSection variant={variant} />).match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
    expect(h1).not.toBeNull();
    expect(h1![1].replace(/<[^>]+>/g, "")).toBe("Learn Answer Engine Optimization");
  });

  it("has the subline and the free-lesson CTA", () => {
    expect(html).toContain("ChatGPT, Perplexity and Google AI Overviews");
    expect(html).toContain("Start lesson 1");
  });

  it("never hides the copy in the server HTML", () => {
    expect(html).not.toMatch(/<h1[^>]*opacity-0/);
    expect(html).not.toMatch(/class="[^"]*\bopacity-0\b[^"]*"[^>]*>[\s\S]*Start lesson 1/);
    expect(html).not.toMatch(/home-hero-copy[^"]*\bhidden\b/);
  });

  it("keeps the globe still, with eight icons on the ring, twinkles and no pause button", () => {
    expect(html).toContain("/hero/globe.webp");
    expect(html).toContain("example citation");
    expect(html.match(/class="engine-logo /g)).toHaveLength(8);
    expect(html).toContain("Meta Muse");
    expect(html).toContain("ChatGPT Dots");
    expect(html).toContain('class="globe-spark"');
    expect(html).not.toContain("globe-control");
    expect(html).not.toMatch(/<canvas|<video/);
  });

  it("links each part of the course in the learning path preview", () => {
    const path = renderToStaticMarkup(<HeroSection variant="path" />);
    for (const { number, part } of courseParts()) {
      expect(path).toContain(`href="#part-${number}"`);
      expect(path).toContain(part.title);
    }
  });

  it("links the example answer to its three sources", () => {
    const html = renderToStaticMarkup(<HeroSection variant="answer" />);
    expect(html).toContain("hero-answer");
    expect(html).toContain('href="/glossary/brand-mention"');
    expect(html).toContain('href="/glossary/citation"');
    expect(html).toContain('href="/tools/share-of-voice-tracker"');
    expect(html).not.toMatch(/<canvas/);
  });

  it("plays a silent, decorative background clip that has a poster and is skipped for reduced motion", () => {
    const html = renderToStaticMarkup(<HeroSection variant="answer" />);
    expect(html).toMatch(/<div class="home-hero-backdrop" aria-hidden="true"><video[^>]*\bmuted=""[^>]*\bposter="\/hero\/flow-poster\.webp"/);
    expect(html).toMatch(/<source src="\/hero\/flow\.webm"[^>]*media="\(prefers-reduced-motion: no-preference\)"/);
    expect(html).toMatch(/<source src="\/hero\/flow\.mp4"[^>]*media="\(prefers-reduced-motion: no-preference\)"/);
  });

  it("lists the course facts from the catalog", () => {
    expect(html).toContain(`${LESSON_CATALOG.length} lessons`);
    expect(html).toContain("Start lesson 1 free");
  });
});
