"use client";

import { useSession } from "next-auth/react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuthModal } from "@/components/AuthModal";
import type { OfferData } from "@/components/OfferBanner";
import Price from "@/components/Price";
import GuaranteeNote from "@/components/GuaranteeNote";
import LessonPlayer from "@/components/player/LessonPlayer";
import LessonDiagram from "@/components/lesson/LessonDiagram";
import LessonHero from "@/components/lesson/LessonHero";
import { BTN_PRIMARY, BTN_SECONDARY, EYEBROW } from "@/components/player/ui";
import { trackEvent } from "@/lib/analytics";
import { submitAuditResult } from "@/lib/audit-submit";
import { HttpError, fetchJson } from "@/lib/fetch-json";
import { FIRST_LESSON_PATH, lessonMeta, nextLessonMeta } from "@/lib/lesson-catalog";
import type { LessonMeta } from "@/lib/lesson-types";
import type { LiveLesson } from "@/lib/lessons";
import type { XpClaim } from "@/lib/xp-claims";

/** What GET /api/lessons/[id] returns (see that route). */
type LessonResponse =
  | (LiveLesson & { preview?: boolean })
  | (LessonMeta & { locked: true })
  | (LessonMeta & { status: "coming-soon" });

function isLocked(l: LessonResponse): l is LessonMeta & { locked: true } {
  return "locked" in l && l.locked === true;
}

function isPlayable(l: LessonResponse): l is LiveLesson & { preview?: boolean } {
  return l.status === "live" && "content" in l;
}

// (bg-obsidian, not bg-ink: ink stays dark in the light theme, obsidian follows it)
const PAGE = "min-h-screen flex flex-col";
const MAIN = "mx-auto w-full max-w-5xl flex-1 px-4 pb-20 pt-6 lg:pt-28 sm:px-6 lg:px-8";
const PANEL = "mx-auto max-w-2xl rounded-2xl border border-sand-500/25 bg-obsidian-light p-6 sm:p-10";

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className={PAGE}>
      <Navbar />
      <main id="lesson-start" className={MAIN}>{children}</main>
      <Footer />
    </div>
  );
}

/** `overview`: server-rendered text about the lesson (LessonOverview), shown while it loads and under the player. */
export default function LessonContent({ overview }: { overview?: React.ReactNode }) {
  const params = useParams();
  const id = String(params.id);
  const { data: session, status } = useSession();
  const { openAuthModal } = useAuthModal();
  const [lesson, setLesson] = useState<LessonResponse | null>(null);
  // "missing" only for a 404; any other failure (network, 5xx) offers a retry instead
  const [loadError, setLoadError] = useState<"missing" | "failed" | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [offer, setOffer] = useState<OfferData | null>(null);
  // null until the subscription check answers, so the upgrade pitch never flashes at a payer.
  // It always resolves: a failed check, or local preview without an account, counts as unpaid.
  const [paid, setPaid] = useState<boolean | null>(null);
  const preview = !!(lesson && isPlayable(lesson) && lesson.preview);
  const guest = status === "unauthenticated" && !preview;

  useEffect(() => {
    setLoadError(null);
    fetchJson<LessonResponse>(`/api/lessons/${id}`)
      .then(setLesson)
      .catch((err) => setLoadError(err instanceof HttpError && err.status === 404 ? "missing" : "failed"));
  }, [id, attempt]);

  useEffect(() => {
    if (!session) {
      if (preview) setPaid(false); // local preview has no account: show the free learner's view
      return;
    }
    fetchJson<{ active: boolean }>("/api/stripe/check-subscription")
      .then((s) => setPaid(!!s.active))
      .catch(() => setPaid(false));
  }, [session, preview]);

  // Lessons need an account, the free one included: a guest gets the sign-up modal as a hard gate
  // (its close button goes back to the course list; the player is never mounted for them) and comes back here
  // after signing in.
  const playable = !!lesson && isPlayable(lesson);
  const prompted = useRef(false);
  const askToSignIn = () =>
    openAuthModal({ next: window.location.pathname + window.location.search, dismissible: false, leaveTo: "/#curriculum" });
  useEffect(() => {
    if (guest && playable && !prompted.current) {
      prompted.current = true;
      askToSignIn();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [guest, playable]);

  useEffect(() => {
    if (playable && session) {
      fetch("/api/progress/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId: id }),
      }).catch(() => null);
    }
  }, [playable, id, session]);

  function handleXP(claim: XpClaim) {
    if (!session) return; // local preview without an account: nothing to save
    // The server prices the claim and pays each key once (a replay after a reload pays 0).
    // fetchJson rejects on a non-2xx response, so a refused claim is logged, not silently treated as saved.
    fetchJson("/api/progress/xp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId: id, ...claim }),
    }).catch((err) => console.error("XP claim not saved", { lessonId: id, ...claim, err }));
  }

  function handleAuditComplete(score: number, total: number) {
    trackEvent("lesson_complete", { lesson_id: id, score, total });
    if (!session) return;
    // Badges are checked only once the result is saved, so streak and completed-count milestones see it.
    void submitAuditResult<{ offer?: OfferData | null }>(id, score, total, (data) => {
      if (data?.offer) {
        setOffer(data.offer);
        trackEvent("offer_shown", { offer_source: data.offer.source, location: "lesson_outro" });
      }
    });
  }

  if (loadError === "failed") {
    return (
      <Shell>
        <section className={`${PANEL} text-center`} role="alert">
          <h1 className="font-display text-3xl text-sand-100 mb-3">Couldn&rsquo;t load this lesson</h1>
          <p className="font-sans text-sand-300 mb-8">Check your connection and try again.</p>
          <button type="button" onClick={() => setAttempt((n) => n + 1)} className={BTN_PRIMARY}>
            Retry
          </button>
        </section>
      </Shell>
    );
  }

  if (loadError === "missing") {
    return (
      <Shell>
        <section className={`${PANEL} text-center`}>
          <h1 className="font-display text-3xl text-sand-100 mb-3">Lesson not found</h1>
          <p className="font-sans text-sand-300 mb-8">There is no lesson at this address.</p>
          <Link href="/dashboard" className={BTN_SECONDARY}>
            Back to the dashboard
          </Link>
        </section>
      </Shell>
    );
  }

  if (!lesson || status === "loading") {
    // The server renders this state, so it carries the lesson's title (the page's h1) and overview for
    // crawlers that don't run JavaScript; the player's own header replaces it once the lesson loads.
    const meta = lessonMeta(id);
    if (meta && overview) {
      return (
        <Shell>
          <LessonHero lesson={meta} />
          <LessonDiagram order={meta.order} />
          <p className="font-sans text-sm text-sand-400" role="status">
            Loading lesson…
          </p>
          {overview}
        </Shell>
      );
    }
    return (
      <div className="min-h-screen flex items-center justify-center" role="status">
        <div className="flex flex-col items-center gap-4">
          <svg className="h-8 w-8 text-cyan-400 motion-safe:animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
            <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <p className="font-sans text-sm text-sand-400">Loading lesson…</p>
        </div>
      </div>
    );
  }

  if (lesson.status === "coming-soon") {
    return (
      <Shell>
        <section className={PANEL}>
          <p className={`${EYEBROW} mb-3`}>Lesson {lesson.order}</p>
          <h1 className="font-display text-3xl sm:text-4xl text-sand-100 mb-4">{lesson.title}</h1>
          <p className="font-sans text-base leading-relaxed text-sand-300 mb-6">{lesson.description}</p>
          <p className="font-sans text-sm text-sand-200 mb-8 rounded-xl border border-cyan-500/30 bg-obsidian-lighter p-4">
            This lesson opens soon. Lifetime access includes every new lesson.
          </p>
          <Link href="/dashboard" className={BTN_SECONDARY}>
            Back to the dashboard
          </Link>
        </section>
      </Shell>
    );
  }

  // A paid lesson without access: its public preview. The hero (the page's one h1) and the server-rendered outline
  // stay as they were while loading, with the unlock offer between them. A guest is offered the free lesson first.
  if (isLocked(lesson)) {
    const location = guest ? "lesson_preview" : "locked_lesson";
    return (
      <Shell>
        <LessonHero lesson={lesson} />
        <LessonDiagram order={lesson.order} />
        <section className="lesson-gate mx-auto max-w-3xl" aria-labelledby="lesson-unlock">
          <h2 id="lesson-unlock" className="font-display text-2xl font-bold text-sand-100 mb-2">
            This lesson is part of the full course
          </h2>
          <p className="font-sans text-base text-sand-300 mb-6">
            Unlock it, and every other lesson, for a one-time <Price className="font-semibold text-sand-100" />.
            {guest ? " Or start with lesson 1, which is free with an account." : ""}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={session ? "/checkout" : "/get-started?next=checkout"}
              onClick={() => trackEvent("upgrade_panel_click", { location, target: "checkout" })}
              className={`${BTN_PRIMARY} w-full sm:w-auto`}
            >
              Get Lifetime Access
            </a>
            {guest && (
              <Link
                href={FIRST_LESSON_PATH}
                onClick={() => trackEvent("upgrade_panel_click", { location, target: "free_lesson" })}
                className={`${BTN_SECONDARY} w-full sm:w-auto`}
              >
                Try lesson 1 free
              </Link>
            )}
          </div>
          <GuaranteeNote included="Every lesson, including each new one as it is released" />
        </section>
        {overview}
        <p className="mx-auto mt-10 max-w-3xl font-sans text-base text-sand-300">
          Ready for the full lesson?{" "}
          <a
            href={session ? "/checkout" : "/get-started?next=checkout"}
            onClick={() => trackEvent("upgrade_panel_click", { location: `${location}_end`, target: "checkout" })}
            className="font-semibold text-cyan-400 underline underline-offset-4"
          >
            Unlock every lesson for <Price />
          </a>
          {guest && (
            <>
              {" "}or{" "}
              <Link href={FIRST_LESSON_PATH} className="font-semibold text-cyan-400 underline underline-offset-4">
                start lesson 1 free
              </Link>
            </>
          )}
          .
        </p>
      </Shell>
    );
  }

  if (!isPlayable(lesson)) return null;

  // Sign-up gate: the forced auth modal (opened by the effect above) sits over this shell.
  if (guest) {
    const c = lesson.content;
    const concepts = c.groups.reduce((n, g) => n + g.concepts.length, 0);
    const checks = c.groups.reduce((n, g) => n + g.check.length, 0);
    return (
      <Shell>
        <LessonHero lesson={lesson} />
        <LessonDiagram order={lesson.order} />
        <section className="lesson-gate mx-auto max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-sand-100 mb-2">What you&rsquo;ll do in this lesson</h2>
          <p className="font-sans text-base text-sand-300 mb-6">
            {lesson.isFree ? "Free with an account. " : ""}Your XP, badges and place in the lesson are saved as you go.
          </p>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            {[
              { n: concepts, label: "concept cards", sub: "each with its sources" },
              { n: checks, label: "quick-check questions", sub: "answered as you go" },
              { n: c.exercise.steps.length, label: "exercise steps", sub: c.exercise.title },
              { n: c.audit.length, label: "audit questions", sub: "to earn the badge" },
            ].map((x) => (
              <li key={x.label} className="lesson-gate-tile">
                <span className="font-display text-3xl font-bold text-sand-100">{x.n}</span>
                <span className="font-sans text-sm font-semibold text-sand-200">{x.label}</span>
                <span className="font-sans text-xs text-sand-400">{x.sub}</span>
              </li>
            ))}
          </ol>
          <button type="button" onClick={askToSignIn} className={BTN_PRIMARY}>
            Sign up free and begin
          </button>
        </section>
        {overview}
      </Shell>
    );
  }

  return (
    <Shell>
      <LessonHero lesson={lesson} />

      <LessonPlayer
        lesson={lesson}
        onXP={handleXP}
        onAuditComplete={handleAuditComplete}
        upgrade={{ paid, offer }}
        next={nextLessonMeta(id)}
      />
      {overview}
    </Shell>
  );
}
