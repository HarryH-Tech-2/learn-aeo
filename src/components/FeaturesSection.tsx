"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LESSON_CATALOG, lessonPath } from "@/lib/lesson-catalog";
import LessonDiagram from "@/components/lesson/LessonDiagram";

export default function FeaturesSection() {
  const track = useRef<HTMLOListElement>(null);
  const [first, setFirst] = useState(0);
  const [visible, setVisible] = useState(3);
  const total = LESSON_CATALOG.length;
  const last = Math.max(0, total - visible);

  useEffect(() => {
    const list = track.current!;
    function update() {
      const count = Number(getComputedStyle(list).getPropertyValue("--per-view"));
      const stride = list.children[1].getBoundingClientRect().left - list.children[0].getBoundingClientRect().left;
      setVisible(count);
      if (stride > 0) setFirst(Math.max(0, Math.min(total - count, Math.round(list.scrollLeft / stride))));
    }
    const observer = new ResizeObserver(update);
    observer.observe(list);
    list.addEventListener("scroll", update);
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", update);
    };
  }, [total]);

  function show(index: number) {
    const list = track.current!;
    const card = list.children[Math.max(0, Math.min(index, last))] as HTMLElement;
    list.scrollTo({ left: card.offsetLeft });
  }

  const range = (i: number) => visible === 1 ? `Lesson ${i + 1}` : `Lessons ${i + 1}–${i + visible}`;

  return (
    <section id="features" aria-labelledby="features-title" className="lesson-gallery">
      <div className="home-width">
        <div className="flex justify-between items-center gap-3">
          <h2 id="features-title">What you’ll learn</h2>
          <div className="lesson-controls">
            {[-1, 1].map(direction => (
              <button key={direction} type="button" aria-label={direction < 0 ? "Previous lessons" : "Next lessons"}
                disabled={direction < 0 ? first === 0 : first === last} onClick={() => show(first + direction * visible)} aria-controls="lesson-previews">
                {direction === 1 && <span>Next</span>}
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d={direction < 0 ? "M20 12H4l7-7M4 12l7 7" : "M4 12h16l-7-7m7 7-7 7"} />
                </svg>
              </button>
            ))}
          </div>
        </div>
        <ol id="lesson-previews" ref={track} aria-label="Browse lessons" tabIndex={0}>
          {LESSON_CATALOG.map(lesson => (
            <li key={lesson.id}>
              <Link href={lessonPath(lesson.id)} prefetch={false}>
                <LessonDiagram order={lesson.order} compact />
                <div>
                  <p className="text-sm font-semibold text-blue-700 mb-1.5">
                    Lesson {lesson.order} <span className="text-slate-500 font-medium"> · {lesson.minutes} min</span>
                  </p>
                  <h3 className="text-xl font-bold leading-tight tracking-tight">{lesson.title}</h3>
                  <p className="mt-2 text-[.95rem] leading-relaxed text-slate-600">{lesson.summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ol>
        <div className="lesson-pagination">
          <span aria-live="polite" aria-atomic="true">{range(first)} of {total}</span>
          <div role="group" aria-label="Jump to lessons">
            {Array.from({ length: Math.ceil(total / visible) }, (_, i) => {
              const start = Math.min(i * visible, last);
              return (
                <button key={i} type="button" aria-controls="lesson-previews"
                  aria-label={`Show ${range(start).toLowerCase()}`}
                  aria-current={i === Math.round(first / visible) ? "true" : undefined}
                  onClick={() => show(start)} />
              );
            })}
          </div>
        </div>
        <p className="text-sand-400 text-center mt-5">
          New to AEO? <Link href="/blog/what-is-aeo" className="text-gold-400 underline underline-offset-2">Read how answer engine optimization works</Link>
          {" "}or{" "}
          <Link href="/course" className="text-gold-400 underline underline-offset-2">see the full AEO course syllabus</Link>
        </p>
      </div>
    </section>
  );
}
