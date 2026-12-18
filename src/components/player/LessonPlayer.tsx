"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { LessonMeta, Question } from "@/lib/lesson-types";
import type { LiveLesson } from "@/lib/lessons";
import { lessonPath } from "@/lib/lesson-catalog";
import {
  auditEventParams,
  beatEventParams,
  buildSteps,
  clampResume,
  partLabel,
  progressFraction,
  resumeKey,
  stepEventParams,
  stepToSave,
  type Step,
} from "@/lib/lesson-flow";
import { isLessonComplete } from "@/lib/pass-mark";
import { conceptBeats } from "@/lib/concept-beats";
import { RESUME_GAME, parseResumeState, pickResume, withResumeStep, type ResumeState } from "@/lib/lesson-resume";
import { XP_REWARDS } from "@/lib/gamification";
import { trackEvent } from "@/lib/analytics";
import UpgradePanel from "@/components/lesson/UpgradePanel";
import type { OfferData } from "@/components/OfferBanner";
import LessonDiagram from "@/components/lesson/LessonDiagram";
import { AnswerExperiment } from "./AnswerExperiment";
import ConceptCard from "./ConceptCard";
import QuestionCard from "./QuestionCard";
import ExampleDissect from "./ExampleDissect";
import ReviewDeck from "./ReviewDeck";
import { readConfidence, writeConfidence, type Confidence, type ConfidenceMap } from "@/lib/concept-confidence";
import AuditResult, { passMark } from "./AuditResult";
import { BTN_PRIMARY, BTN_SECONDARY, EYEBROW, FOCUS, HEADING, PROSE } from "./ui";
import { auditGain, claimExerciseAnswer, claimXp, cleanKey } from "./xp";
import { AUDIT_KEY, auditXp, checkKey, conceptKey, exerciseKey, type XpClaim } from "@/lib/xp-claims";

export type LessonPlayerProps = {
  lesson: LiveLesson;
  /** A step that earned XP in this sitting; the server prices it and pays each key once. */
  onXP: (claim: XpClaim) => void;
  onAuditComplete: (score: number, total: number) => void;
  upgrade: { paid: boolean | null; offer: OfferData | null };
  /** For the outro's "next lesson" link. */
  next?: LessonMeta;
  /**
   * Default true: save and restore the step in localStorage[resumeKey(id)] and, for a signed-in learner, on
   * their account (src/lib/lesson-resume.ts) so the place follows them to another device.
   */
  persist?: boolean;
};

const STEP_LABEL: Record<Step["kind"], string> = {
  intro: "Introduction",
  concept: "Concept",
  check: "Quick check",
  exercise: "Exercise",
  example: "Example",
  audit: "Audit",
  outro: "Wrap-up",
};

/** Questions one at a time in practice mode, then `done` once they are all answered. */
function PracticeSet({
  questions,
  onAnswered,
  onFinish,
  done,
}: {
  questions: Question[];
  onAnswered: (q: Question, firstTryRight: boolean) => void;
  onFinish?: (allFirstTry: boolean) => void;
  done: ReactNode;
}) {
  const [at, setAt] = useState(0);
  const clean = useRef(true);
  const q = questions[at];
  if (!q) return <>{done}</>;
  return (
    <div className="space-y-4">
      {questions.length > 1 && (
        <p className="font-sans text-sm text-sand-400">
          Question {at + 1} of {questions.length}
        </p>
      )}
      <QuestionCard
        key={`${at}:${q.id}`}
        question={q}
        mode="practice"
        onAnswered={(right) => {
          onAnswered(q, right);
          if (!right) clean.current = false;
          if (at + 1 >= questions.length) onFinish?.(clean.current);
          setAt(at + 1);
        }}
      />
    </div>
  );
}

/** The final audit: one answer per question, no feedback until the end. */
function AuditRunner({ questions, onFinish }: { questions: Question[]; onFinish: (answers: boolean[]) => void }) {
  const [answers, setAnswers] = useState<boolean[]>([]);
  const q = questions[answers.length];
  if (!q) return null;
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className={EYEBROW}>Final audit</p>
        <h2 className={HEADING}>
          Question {answers.length + 1} of {questions.length}
        </h2>
        {answers.length === 0 && (
          <p className={PROSE}>
            One answer per question, and no feedback until the end. You pass with {passMark(questions.length)} of{" "}
            {questions.length}.
          </p>
        )}
        <p className="font-sans text-sm text-sand-400">Leaving the audit restarts it.</p>
      </header>
      <QuestionCard
        key={`${answers.length}:${q.id}`}
        question={q}
        mode="audit"
        onAnswered={(right) => {
          const next = [...answers, right];
          if (next.length >= questions.length) onFinish(next);
          else setAnswers(next);
        }}
      />
    </div>
  );
}

export default function LessonPlayer({ lesson, onXP, onAuditComplete, upgrade, next, persist = true }: LessonPlayerProps) {
  const content = lesson.content;
  const steps = useMemo(() => buildSteps(content), [content]);
  const auditIndex = steps.findIndex((s) => s.kind === "audit");
  const reduceMotion = useReducedMotion();

  const [index, setIndex] = useState(0);
  // with persistence on, saving waits until the saved step has been read back
  const [restored, setRestored] = useState(!persist);
  const [auditAnswers, setAuditAnswers] = useState<boolean[] | null>(null);
  // once passed in this sitting, the lesson is finished: the saved step is cleared (stepToSave)
  const [auditPassed, setAuditPassed] = useState(false);
  const [auditRun, setAuditRun] = useState(0);
  const [sessionXp, setSessionXp] = useState(0);
  const awarded = useRef(new Set<string>());
  // best audit value this sitting: a retake shows (and sends) only an improvement
  const auditBest = useRef(0);
  const topRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  /**
   * Claim an XP key once per sitting, paid or not (claimXp), so going Back and
   * answering again earns nothing, and a wrong first try stays unpaid.
   */
  const award = useCallback(
    (key: string, xp: number) => {
      const paid = claimXp(awarded.current, key, xp);
      if (paid <= 0) return;
      setSessionXp((x) => x + paid);
      onXP({ key });
    },
    [onXP],
  );

  /** An exercise answer: a wrong first answer also forfeits the clean-run bonus for the sitting. */
  const awardExercise = (exerciseId: string, questionId: string, right: boolean) => {
    const paid = claimExerciseAnswer(awarded.current, exerciseId, questionId, right, XP_REWARDS.exerciseCorrect);
    if (paid <= 0) return;
    setSessionXp((x) => x + paid);
    onXP({ key: exerciseKey(exerciseId, questionId) });
  };

  // The account copy of every lesson's place (null until read, and it stays null when signed out), and
  // whether the learner has moved since the page opened: a late server answer never yanks them back or forward.
  const serverResume = useRef<ResumeState | null>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (!persist) return;
    let local: number | null = null;
    try {
      const raw = window.localStorage.getItem(resumeKey(lesson.id));
      if (raw !== null) local = clampResume(JSON.parse(raw), steps);
    } catch {
      // storage blocked or a corrupt value: start at the beginning
    }
    if (local !== null) setIndex(local);
    setRestored(true);

    let canceled = false;
    fetch(`/api/game-state?game=${RESUME_GAME}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { state?: unknown } | null) => {
        if (canceled || !data) return;
        const state = parseResumeState(data.state);
        serverResume.current = state;
        const pick = pickResume(local, state[lesson.id] ?? null);
        if (pick !== null && pick !== local && !moved.current) setIndex(clampResume(pick, steps));
      })
      .catch(() => {
        // offline or signed out: this browser's copy is all there is
      });
    return () => {
      canceled = true;
    };
  }, [persist, lesson.id, steps]);

  useEffect(() => {
    if (!persist || !restored) return;
    const save = stepToSave(index, auditPassed);
    try {
      if (save === null) window.localStorage.removeItem(resumeKey(lesson.id));
      else window.localStorage.setItem(resumeKey(lesson.id), JSON.stringify(save));
    } catch {
      // storage unavailable: the lesson still works, it just will not resume
    }
    // the account copy waits until it has been read, so other lessons' places are never overwritten
    const current = serverResume.current;
    if (!current || current[lesson.id] === (save ?? undefined)) return;
    const timer = window.setTimeout(() => {
      const state = withResumeStep(serverResume.current ?? current, lesson.id, save);
      serverResume.current = state;
      fetch("/api/game-state", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ game: RESUME_GAME, state }),
        keepalive: true,
      }).catch(() => {});
    }, 800);
    return () => window.clearTimeout(timer);
  }, [persist, restored, index, auditPassed, lesson.id]);

  useEffect(() => {
    if (!restored) return;
    trackEvent("lesson_step", stepEventParams(lesson.id, steps[index], index, steps.length));
  }, [restored, index, steps, lesson.id]);

  // Bring the top of the player back into view when a step changes below the fold.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const el = topRef.current;
    if (el && el.getBoundingClientRect().top < 0) {
      el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  }, [index, reduceMotion]);

  const step = steps[index] ?? steps[0];

  // "Got it / Not sure yet" per concept, kept in this browser (src/lib/concept-confidence.ts) for the outro's review
  const [confidence, setConfidence] = useState<ConfidenceMap>({});
  useEffect(() => setConfidence(readConfidence(lesson.id)), [lesson.id]);
  const rateConcept = (conceptId: string, c: Confidence) => {
    setConfidence((m) => {
      const next = { ...m, [conceptId]: c };
      writeConfidence(lesson.id, next);
      return next;
    });
    trackEvent("concept_confidence", { lesson_id: lesson.id, concept_id: conceptId, confidence: c });
  };

  // A concept card opens a beat at a time (src/lib/concept-beats.ts): the main button reveals the next beat until
  // the card is whole, then moves on. A card already read in this sitting opens whole when revisited.
  const [beatsShown, setBeatsShown] = useState(1);
  const [readCards, setReadCards] = useState<ReadonlySet<number>>(() => new Set());
  const beatsTotal = step.kind === "concept"
    ? conceptBeats(content.groups[step.group].concepts[step.concept], content.examplesFirst).length
    : 0;
  const moreBeats = step.kind === "concept" && !readCards.has(index) && beatsShown < beatsTotal;
  const showWholeCard = () => setBeatsShown(beatsTotal);

  const goNext = () => {
    moved.current = true;
    if (moreBeats) {
      const beat = beatsShown + 1;
      setBeatsShown(beat);
      trackEvent("lesson_beat", beatEventParams(lesson.id, index, beat, beatsTotal));
      return;
    }
    if (step.kind === "concept") {
      setReadCards((seen) => new Set(seen).add(index));
      award(conceptKey(content.groups[step.group].concepts[step.concept].id), XP_REWARDS.conceptRead);
    }
    setBeatsShown(1);
    setIndex((i) => Math.min(i + 1, steps.length - 1));
  };
  const goBack = () => {
    moved.current = true;
    setBeatsShown(1);
    setIndex((i) => Math.max(i - 1, 0));
  };

  const finishAudit = (answers: boolean[]) => {
    const total = answers.length;
    const score = answers.filter(Boolean).length;
    const passed = isLessonComplete(score, total);
    setAuditAnswers(answers);
    if (passed) setAuditPassed(true);
    onAuditComplete(score, total);
    trackEvent("lesson_audit_complete", auditEventParams(lesson.id, score, total, passed));
    // a retake earns only what it adds over the best run (the server keeps the best across sittings)
    const value = auditXp(score, total);
    const gain = auditGain(auditBest.current, value);
    if (gain > 0) {
      auditBest.current = value;
      setSessionXp((x) => x + gain);
      onXP({ key: AUDIT_KEY, auditScore: score });
    }
  };

  const retakeAudit = () => {
    setAuditAnswers(null);
    setAuditRun((r) => r + 1);
    if (auditIndex >= 0) setIndex(auditIndex);
  };

  const canGoNext = step.kind !== "outro" && !(step.kind === "audit" && auditAnswers === null);

  function renderStep(s: Step): ReactNode {
    switch (s.kind) {
      case "intro":
        return (
          <article className="space-y-6">
            {!content.warmup && (
              <header className="space-y-2">
                <p className={EYEBROW}>
                  Lesson {lesson.order} · {lesson.level} · about {lesson.minutes} minutes
                </p>
                <h2 className={HEADING}>{lesson.title}</h2>
              </header>
            )}
            <p className={`${PROSE} text-lg text-sand-200`}>{content.intro}</p>
            {content.warmup ? <AnswerExperiment example={content.warmup} /> : <LessonDiagram order={lesson.order} />}
            <div className="space-y-3">
              <p className={`${PROSE} text-sm text-sand-300`}>
                Work through {content.groups.length} short parts, then put them into practice. Your account saves your place.
              </p>
              <ol className="max-w-[68ch] space-y-1.5 font-sans text-sm text-sand-300">
                {content.groups.map((g, i) => (
                  <li key={g.id} className="flex gap-3">
                    <span className="w-14 shrink-0 font-semibold text-cyan-400">Part {i + 1}</span>
                    <span>
                      {g.title} <span className="text-sand-400">· {g.concepts.length} ideas and a quick check</span>
                    </span>
                  </li>
                ))}
                <li className="flex gap-3">
                  <span className="w-14 shrink-0 font-semibold text-cyan-400">Finish</span>
                  <span>An exercise, a real-world example and a short audit</span>
                </li>
              </ol>
              {content.warmup && (
                <details>
                  <summary className={`cursor-pointer text-sm font-semibold text-cyan-400 ${FOCUS}`}>View or download the lesson diagram</summary>
                  <LessonDiagram order={lesson.order} />
                </details>
              )}
            </div>
          </article>
        );
      case "concept": {
        const group = content.groups[s.group];
        return (
          <ConceptCard
            concept={group.concepts[s.concept]}
            examplesFirst={content.examplesFirst}
            eyebrow={`${group.title} · ${s.concept + 1} of ${group.concepts.length}`}
            confidence={confidence[group.concepts[s.concept].id]}
            onConfidence={(c) => rateConcept(group.concepts[s.concept].id, c)}
            shown={readCards.has(index) ? undefined : beatsShown}
            onShowAll={showWholeCard}
          />
        );
      }
      case "check": {
        const group = content.groups[s.group];
        return (
          <section className="space-y-6">
            <header className="space-y-2">
              <p className={EYEBROW}>
                Quick check · {partLabel(s.group, content)} · {group.title}
              </p>
              <h2 className={HEADING}>Check what you have just read</h2>
            </header>
            <PracticeSet
              key={`check-${s.group}`}
              questions={group.check}
              onAnswered={(q, right) => award(checkKey(q.id), right ? XP_REWARDS.checkCorrect : 0)}
              done={
                <div className="max-w-[68ch] space-y-1 rounded-xl border-l-2 border-cyan-500 bg-cyan-500/5 py-3 pl-4 pr-4">
                  <p className="font-sans text-sm font-semibold text-cyan-400">{partLabel(s.group, content)} done</p>
                  <p className={PROSE}>
                    {s.group + 1 < content.groups.length
                      ? "A good place for a break if you need one: your place is saved. Press Next to start the next part."
                      : "That is every part. Press Next for the hands-on finish."}
                  </p>
                </div>
              }
            />
          </section>
        );
      }
      case "exercise": {
        const x = content.exercise;
        return (
          <section className="space-y-6">
            <header className="space-y-2">
              <p className={EYEBROW}>Exercise</p>
              <h2 className={HEADING}>{x.title}</h2>
              <p className={PROSE}>{x.brief}</p>
            </header>
            <PracticeSet
              key="exercise"
              questions={x.steps}
              onAnswered={(q, right) => awardExercise(x.id, q.id, right)}
              onFinish={(clean) => award(cleanKey(x.id), clean ? XP_REWARDS.exerciseClean : 0)}
              done={
                <div className="max-w-[68ch] rounded-xl border-l-2 border-cyan-500 bg-cyan-500/5 py-3 pl-4 pr-4">
                  <h3 className="mb-1.5 font-sans text-sm font-semibold text-cyan-400">Debrief</h3>
                  <p className={PROSE}>{x.debrief}</p>
                </div>
              }
            />
          </section>
        );
      }
      case "example":
        return <ExampleDissect example={content.example} />;
      case "audit":
        return auditAnswers ? (
          <AuditResult questions={content.audit} answers={auditAnswers} onRetake={retakeAudit} onContinue={goNext} />
        ) : (
          <AuditRunner key={auditRun} questions={content.audit} onFinish={finishAudit} />
        );
      case "outro":
        return (
          <Outro
            lesson={lesson}
            auditAnswers={auditAnswers}
            xp={sessionXp}
            upgrade={upgrade}
            next={next}
            onRetake={retakeAudit}
          />
        );
    }
  }

  const within = step.kind === "concept" && !readCards.has(index) && beatsTotal > 0 ? (beatsShown - 1) / beatsTotal : 0;
  const pct = Math.round(progressFraction(index, steps, within) * 100);

  return (
    <div ref={topRef} className="mx-auto w-full max-w-3xl scroll-mt-24 font-sans">
      <header className="mb-5 space-y-3">
        <p className="flex flex-wrap items-baseline gap-x-2 text-sm text-sand-400">
          <span className="font-semibold text-cyan-400">Lesson {lesson.order}</span>
          <span aria-hidden="true">·</span>
          <span>{STEP_LABEL[step.kind]}</span>
        </p>
        <div
          role="progressbar"
          aria-label="Lesson progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
          className="h-1.5 overflow-hidden rounded-full bg-obsidian-lighter"
        >
          <div
            className="h-full rounded-full bg-cyan-500 transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${pct}%` }}
          />
        </div>
      </header>

      <div className="rounded-2xl border border-sand-500/20 bg-obsidian-light p-5 sm:p-8 md:p-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={index}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
          >
            {renderStep(step)}
          </motion.div>
        </AnimatePresence>
      </div>

      <nav aria-label="Lesson steps" className="mt-5 flex items-center justify-between gap-3">
        <button type="button" className={BTN_SECONDARY} onClick={goBack} disabled={index === 0}>
          Back
        </button>
        <span className="text-sm text-sand-400" aria-live="polite">
          Step {index + 1} of {steps.length}
        </span>
        {step.kind !== "outro" ? (
          <button
            type="button"
            className={BTN_PRIMARY}
            onClick={goNext}
            disabled={!canGoNext}
            title={canGoNext ? undefined : "Finish the audit to carry on"}
          >
            {moreBeats ? "Continue" : "Next"}
          </button>
        ) : (
          <span className="w-[5.5rem]" aria-hidden="true" />
        )}
      </nav>
    </div>
  );
}

function Outro({
  lesson,
  auditAnswers,
  xp,
  upgrade,
  next,
  onRetake,
}: {
  lesson: LiveLesson;
  auditAnswers: boolean[] | null;
  xp: number;
  upgrade: LessonPlayerProps["upgrade"];
  next?: LessonMeta;
  onRetake: () => void;
}) {
  const total = auditAnswers?.length ?? 0;
  const score = auditAnswers?.filter(Boolean).length ?? 0;
  const passed = auditAnswers !== null && isLessonComplete(score, total);
  const showUpgrade = lesson.isFree && upgrade.paid === false;
  // A free lesson waits for the subscription check rather than flashing a link at someone about to see the pitch.
  const waiting = lesson.isFree && upgrade.paid === null;

  return (
    <article className="space-y-6">
      <header className="space-y-2">
        <p className={EYEBROW}>Lesson {lesson.order}</p>
        <h2 className={HEADING}>{passed ? "Lesson complete" : "Nearly there"}</h2>
      </header>

      {auditAnswers && (
        <p className={`${PROSE} text-lg text-sand-200`}>
          {passed
            ? `You passed the audit with ${score} of ${total}.`
            : `You scored ${score} of ${total} on the audit. You need ${passMark(total)} to pass this lesson.`}
        </p>
      )}
      {auditAnswers && !passed && (
        <button type="button" className={BTN_PRIMARY} onClick={onRetake}>
          Retake the audit
        </button>
      )}
      {!auditAnswers && (
        <div className="space-y-3">
          <p className={`${PROSE} text-lg text-sand-200`}>
            You have not taken the audit in this sitting. Take it to finish the lesson.
          </p>
          <button type="button" className={BTN_PRIMARY} onClick={onRetake}>
            Take the audit
          </button>
        </div>
      )}

      <p className={PROSE}>{lesson.content.outro}</p>

      <ReviewDeck lessonId={lesson.id} concepts={lesson.content.groups.flatMap((g) => g.concepts)} />

      <p className="font-sans text-sm text-sand-300">
        You earned <span className="font-semibold text-gold-400">{xp} XP</span> this sitting.
      </p>

      {showUpgrade ? (
        <UpgradePanel paid={upgrade.paid} offer={upgrade.offer} location="lesson_outro" />
      ) : waiting ? null : next ? (
        next.status === "coming-soon" ? (
          <p className="rounded-xl border border-sand-500/30 bg-obsidian-lighter p-4 font-sans text-sm text-sand-300">
            Next: <span className="font-semibold text-sand-100">Lesson {next.order}</span>, {next.title}. Coming soon.
          </p>
        ) : (
          <Link
            href={lessonPath(next.id)}
            className={`inline-flex items-center gap-2 rounded-full bg-cyan-500 px-6 py-3 font-sans text-sm font-semibold text-obsidian transition-colors hover:bg-cyan-400 ${FOCUS}`}
          >
            Continue to Lesson {next.order}
          </Link>
        )
      ) : null}
    </article>
  );
}
