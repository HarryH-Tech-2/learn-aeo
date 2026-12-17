"use client";

import { useState } from "react";
import { LESSON_CATALOG, lessonPath } from "@/lib/lesson-catalog";
import { absoluteUrl } from "@/lib/site";

export default function DiagramActions({ order }: { order: number }) {
  const [message, setMessage] = useState("");
  const lesson = LESSON_CATALOG[order - 1];
  const source = absoluteUrl(lessonPath(lesson.id));

  function download(button: HTMLButtonElement) {
    const figure = button.closest("figure")!;
    const svg = figure.querySelector("svg")!.cloneNode(true) as SVGSVGElement;
    svg.removeAttribute("aria-hidden");
    svg.setAttribute("color", figure.style.color);
    svg.setAttribute("font-family", "Arial, sans-serif");
    svg.setAttribute("width", "1312");
    svg.setAttribute("height", "600");
    const title = document.createElementNS(svg.namespaceURI, "title");
    title.textContent = lesson.title;
    const description = document.createElementNS(svg.namespaceURI, "desc");
    description.textContent = `${figure.querySelector("figcaption p")?.textContent} — Learn AEO · ${source}`;
    svg.prepend(title, description);
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], {type: "image/svg+xml"}));
    const link = document.createElement("a");
    link.href = url;
    link.download = `learn-aeo-${lesson.id}.svg`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pb-2 text-sm font-semibold text-blue-800 sm:col-span-full">
      <button type="button" className="underline underline-offset-4" onClick={e => download(e.currentTarget)}>Download SVG</button>
      <button type="button" className="underline underline-offset-4" onClick={async () => {
        try { await navigator.clipboard.writeText(source); setMessage("Lesson link copied"); }
        catch { setMessage(source); }
      }}>Copy lesson link</button>
      <span role="status" className="break-all empty:hidden">{message}</span>
    </div>
  );
}
