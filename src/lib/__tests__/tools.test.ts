import { describe, it, expect } from "vitest";
import { TOOLS, practiceTools, toolPath } from "@/lib/tools";
import { LESSON_CATALOG, lessonMeta } from "@/lib/lesson-catalog";

describe("TOOLS catalog", () => {
  it("lists the tools in order, with clean unique slugs", () => {
    expect(TOOLS.map((t) => t.slug)).toEqual([
      "aeo-website-audit",
      "ai-crawler-checker",
      "citability-checker",
      "schema-generator",
      "share-of-voice-tracker",
      "ai-bot-log-analyzer",
      "llms-txt-generator",
    ]);
    for (const t of TOOLS) expect(t.slug).toMatch(/^[a-z0-9-]+$/);
    expect(new Set(TOOLS.map((t) => t.slug)).size).toBe(TOOLS.length);
  });

  it("marks the server-side fetchers and the client-side builders", () => {
    expect(TOOLS.map((t) => t.kind)).toEqual(["server", "server", "server", "client", "client", "client", "client"]);
  });

  it("has a one-sentence summary for each tool", () => {
    for (const t of TOOLS) {
      expect(t.name.length).toBeGreaterThan(3);
      expect(t.summary).toMatch(/^[A-Z].*\.$/);
    }
  });

  it("builds tool paths", () => {
    expect(toolPath("ai-crawler-checker")).toBe("/tools/ai-crawler-checker");
  });

  it("connects every tool to a live lesson", () => {
    for (const tool of TOOLS) expect(lessonMeta(tool.lessonId)?.status, tool.slug).toBe("live");
  });

  it("puts the relevant activities in the course and keeps llms.txt optional", () => {
    const activities = LESSON_CATALOG.flatMap(lesson =>
      practiceTools(lesson.id).map(tool => [lesson.order, tool.slug])
    );
    expect(activities).toEqual([
      [1, "aeo-website-audit"],
      [2, "ai-crawler-checker"],
      [3, "citability-checker"],
      [4, "schema-generator"],
      [7, "share-of-voice-tracker"],
      [7, "ai-bot-log-analyzer"],
    ]);
  });
});
