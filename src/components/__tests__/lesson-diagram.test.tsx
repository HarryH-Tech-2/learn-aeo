import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import LessonDiagram from "@/components/lesson/LessonDiagram";
import { LESSON_CATALOG } from "@/lib/lesson-catalog";

describe("lesson diagrams", () => {
  it.each(LESSON_CATALOG)("renders an accessible example for $title", ({ order }) => {
    const html = renderToStaticMarkup(<LessonDiagram order={order} />);
    expect(html).toContain("<svg");
    expect(html).toMatch(/<figcaption>.+<\/figcaption>/);
    expect(html).toContain("Download SVG");
    expect(html).toContain("Copy lesson link");
  });

  it("keeps a text equivalent for compact previews", () => {
    const html = renderToStaticMarkup(<LessonDiagram order={7} compact />);
    expect(html).toContain('figcaption class="sr-only"');
    expect(html).toContain("42 of 120 answers");
    expect(html).toContain("35%");
    expect(html).toContain("15%");
  });
});
