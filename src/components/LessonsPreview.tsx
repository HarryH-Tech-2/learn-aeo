"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import LessonDiagram from "@/components/lesson/LessonDiagram";
import Price from "@/components/Price";
import FreeCourseCta from "@/components/FreeCourseCta";
import { useFreeCourseGuest } from "@/components/useFreeCourseGuest";
import { useAuthModal } from "@/components/AuthModal";
import { LESSON_CATALOG, courseParts, lessonPath } from "@/lib/lesson-catalog";

const lessonIcons = [
  "M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
  "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M2 12h20 M12 2q-9 10 0 20 9-10 0-20",
  "M3 21l5-1L21 7l-4-4L4 16z M14 6l4 4 M13 21h8",
  "M9 2h6v6H9z M3 16h6v6H3z M15 16h6v6h-6z M12 8v4 M6 16v-4h12v4",
  "M9 15l6-6 M8 10l-3 3a4.25 4.25 0 0 0 6 6l3-3 M16 14l3-3a4.25 4.25 0 0 0-6-6l-3 3",
  "M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5",
  "M3 3v18h18 M8 16v-4 M13 16V5 M18 16V9",
  "M9 4H5v18h14V4h-4 M9 2h6v4H9z M8 14l3 3 5-6",
  "M4 7h16l1 14H3z M9 10V5a3 3 0 0 1 6 0v5",
  "M20 10q0 5-8 12-8-7-8-12a8 8 0 0 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  "M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2 M10 9l5 3-5 3z",
  "M12 2l9 4v5q0 7-9 11-9-4-9-11V6z M8 12l3 3 5-6",
];

export default function LessonsPreview() {
  const { data: session } = useSession();
  const freeGuest = useFreeCourseGuest();
  const { openAuthModal } = useAuthModal();
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="lessons" className="curriculum home-width" aria-labelledby="curriculum-title">
      <h2 id="curriculum-title" className="home-heading">
        {LESSON_CATALOG.length} lessons, one complete AEO course
      </h2>
      {courseParts().map(({ part, number, lessons }) => (
        <section className="course-part" key={part.title} id={`part-${number}`}>
          <div className="part-info">
            <h3><span><span className="sr-only">Part </span>{number}</span>{part.title}</h3>
            <p>{part.summary}</p>
          </div>
          <div className="part-lessons">
            {lessons.map(lesson => {
              const isOpen = openId === lesson.id;
              const panel = `lesson-panel-${lesson.id}`;
              const start = <>Start lesson <span aria-hidden="true">→</span></>;
              return (
                <div key={lesson.id} className="preview-lesson" data-open={isOpen}>
                  <h4>
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : lesson.id)}
                      aria-expanded={isOpen}
                      aria-controls={panel}
                    >
                      <span className="lesson-icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" strokeLinecap="round">
                          <path d={lessonIcons[lesson.order - 1]} />
                        </svg>
                      </span>
                      <span className="lesson-copy">
                        <strong><span className="sr-only">Lesson {lesson.order}. </span>{lesson.title}</strong>
                        <span>{lesson.summary}</span>
                      </span>
                      <span className="lesson-meta">
                        {lesson.status === "coming-soon" ? <span>Coming soon</span> :
                          (lesson.isFree || freeGuest) && <span>Free</span>}
                        {lesson.minutes} min
                      </span>
                      <svg className="lesson-chevron" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9l6 6 6-6" />
                      </svg>
                    </button>
                  </h4>
                  <div id={panel} className="accordion-panel" data-open={isOpen}>
                    <div>
                      <div className="lesson-detail">
                        {isOpen && <LessonDiagram order={lesson.order} />}
                        <p>{lesson.description}</p>
                        <div className="mt-4 flex items-center justify-between flex-wrap gap-4">
                          <span className="capitalize text-sm font-semibold">{lesson.level}</span>
                          {lesson.status === "live" && (
                            !session && !lesson.isFree ? (
                              <button type="button" className="btn-primary" onClick={() => openAuthModal({ next: lessonPath(lesson.id) })}>
                                {start}
                              </button>
                            ) : (
                              <Link className="btn-primary" href={lessonPath(lesson.id)}>{start}</Link>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
      {!session && (
        <div className="text-center mt-10">
          {freeGuest ? <FreeCourseCta location="lessons_preview" compact label="All Lessons Free · Create My Account" /> : (
            <button type="button" onClick={() => openAuthModal({ next: "checkout" })} className="btn-primary">
              Unlock all lessons · <Price /> lifetime
            </button>
          )}
        </div>
      )}
    </section>
  );
}
