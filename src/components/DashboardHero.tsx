"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BADGE_DEFINITIONS, getLevelTitle, getXPForNextLevel } from "@/lib/gamification";
import { lessonPath } from "@/lib/lesson-catalog";
import type { LessonView } from "@/lib/lesson-progress";

/**
 * The top of the dashboard: a greeting, the next lesson to work on as one "continue" card with a clear button,
 * the learner's level as a ring, and a row of stat cards (lessons, XP, streak, badges).
 */
export default function DashboardHero({
  firstName,
  xp,
  streak,
  badgesEarned,
  lessons,
  paid,
}: {
  firstName: string;
  xp: number;
  streak: number;
  badgesEarned: number;
  lessons: LessonView[];
  paid: boolean;
}) {
  const { currentLevel, nextLevelXP, progress } = getXPForNextLevel(xp);
  const title = getLevelTitle(currentLevel);
  const done = lessons.filter((d) => d.progressStatus === "done").length;
  const total = lessons.length;
  const next = lessons.find((d) => d.progressStatus === "next");
  const firstLocked = lessons.find((d) => d.progressStatus === "locked");
  const allDone = done === total;
  const pct = total ? Math.round((done / total) * 100) : 0;

  // SVG ring: circumference of r=42
  const C = 2 * Math.PI * 42;

  const cont = allDone
    ? {
        href: "/certificate",
        kicker: "Course complete",
        title: "Get your certificate",
        meta: "Download it and share the verify link.",
        cta: "View certificate",
      }
    : next
      ? {
          href: lessonPath(next.id),
          kicker: `${next.started ? "Continue" : "Up next"} · Lesson ${next.order}`,
          title: next.title,
          meta: `${next.minutes} min · ${next.summary}`,
          cta: next.started ? "Continue lesson" : "Start lesson",
        }
      : firstLocked && !paid
        ? {
            href: "/pricing",
            kicker: `Next: Lesson ${firstLocked.order}`,
            title: "Unlock the rest of the course",
            meta: `Every plan opens all ${total} lessons.`,
            cta: "See plans",
          }
        : {
            href: null,
            kicker: "Your course",
            title: "Pick any open lesson",
            meta: "Every lesson below is open to you.",
            cta: null,
          };

  return (
    <section aria-label="Your progress" className="mb-10">
      <header className="mb-6">
        <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-sand-100">
          Welcome back, {firstName}
        </h1>
        <p className="font-body text-base text-sand-400 mt-2">
          {allDone
            ? "You've completed every lesson in the course."
            : done === 0
              ? "Start with Lesson 1 to see how AI answers choose their sources."
              : `${done} of ${total} lessons complete. Pick up where you left off.`}
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        {/* Continue */}
        <div className="dash-card dash-continue">
            <p className="dash-eyebrow">{cont.kicker}</p>
            <h2 className="font-display text-xl md:text-2xl font-bold text-sand-100 mt-1.5">{cont.title}</h2>
            <p className="font-body text-sm text-sand-400 mt-1.5 max-w-xl">{cont.meta}</p>
            {cont.href && (
            <div className="mt-5">
              <Link href={cont.href} className="btn-primary">
                {cont.cta}
                <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 -mr-0.5" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M3 10a.75.75 0 0 1 .75-.75h10.64l-3.22-3.22a.75.75 0 1 1 1.06-1.06l4.5 4.5a.75.75 0 0 1 0 1.06l-4.5 4.5a.75.75 0 1 1-1.06-1.06l3.22-3.22H3.75A.75.75 0 0 1 3 10Z"
                    clipRule="evenodd"
                  />
                </svg>
              </Link>
            </div>
            )}
        </div>

        {/* Level */}
        <div className="dash-card flex items-center gap-5">
          <div className="relative w-20 h-20 shrink-0">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90" aria-hidden="true">
              <circle cx="50" cy="50" r="42" className="dash-ring-track" />
              <motion.circle
                cx="50"
                cy="50"
                r="42"
                className="dash-ring-fill"
                strokeDasharray={C}
                initial={{ strokeDashoffset: C }}
                animate={{ strokeDashoffset: C * (1 - progress) }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </svg>
            <span className="absolute inset-0 grid place-items-center font-display text-2xl font-bold text-sand-100">
              {currentLevel}
            </span>
          </div>
          <div className="min-w-0">
            <p className="dash-eyebrow">Level {currentLevel}</p>
            <p className="font-display text-lg font-bold text-sand-100 mt-1">{title}</p>
            <p className="font-body text-sm text-sand-400 mt-0.5">
              {nextLevelXP ? `${nextLevelXP - xp} XP to level ${currentLevel + 1}` : "Top level reached"}
            </p>
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
        <div className="dash-card dash-stat">
          <dt>Lessons complete</dt>
          <dd>
            {done}
            <span> / {total}</span>
          </dd>
          <div
            className="dash-bar"
            role="progressbar"
            aria-label="Course progress"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <span style={{ width: `${pct}%` }} />
          </div>
        </div>
        <div className="dash-card dash-stat">
          <dt>Total XP</dt>
          <dd>{xp.toLocaleString()}</dd>
        </div>
        <div className="dash-card dash-stat">
          <dt>Day streak</dt>
          <dd>
            {streak}
            <span>{streak === 1 ? " day" : " days"}</span>
          </dd>
        </div>
        <div className="dash-card dash-stat">
          <dt>Badges earned</dt>
          <dd>
            {badgesEarned}
            <span> / {BADGE_DEFINITIONS.length}</span>
          </dd>
        </div>
      </dl>
    </section>
  );
}
