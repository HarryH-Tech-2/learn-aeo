// Lesson step sequencing and resume handling: turns lesson content into a flat
// list of steps, and sanitizes a saved position so a reload never lands past
// the audit or on a corrupt value.

import { COOKIE_PREFIX } from "@/lib/site";
import type { LessonContent } from "./lesson-types";

export type Step =
  | { kind: "intro" }
  | { kind: "concept"; group: number; concept: number }
  | { kind: "check"; group: number }
  | { kind: "exercise" }
  | { kind: "example" }
  | { kind: "audit" }
  | { kind: "outro" };

export function buildSteps(content: LessonContent): Step[] {
  const steps: Step[] = [{ kind: "intro" }];
  content.groups.forEach((g, group) => {
    g.concepts.forEach((_, concept) => steps.push({ kind: "concept", group, concept }));
    steps.push({ kind: "check", group });
  });
  steps.push({ kind: "exercise" }, { kind: "example" }, { kind: "audit" }, { kind: "outro" });
  return steps;
}

/** A saved step index, limited to 0..audit. Anything that is not an integer gives 0. */
export function clampResume(saved: unknown, steps: Step[]): number {
  if (typeof saved !== "number" || !Number.isInteger(saved) || saved < 0) return 0;
  const audit = steps.findIndex((s) => s.kind === "audit");
  const max = audit >= 0 ? audit : steps.length - 1;
  return Math.min(saved, Math.max(max, 0));
}

export function resumeKey(lessonId: string): string {
  return `${COOKIE_PREFIX}lesson_${lessonId}`;
}

/**
 * How far through the lesson, 0..1. `within` (0..1) is how far through the current step, so the bar also
 * moves as a concept card reveals its beats instead of standing still for several taps.
 */
export function progressFraction(index: number, steps: Step[], within = 0): number {
  if (steps.length <= 1) return 0;
  const part = Math.min(1, Math.max(0, within));
  return Math.min(1, Math.max(0, (index + part) / (steps.length - 1)));
}

/** "Part 2 of 3" for a concept-group check: the lesson's natural stopping points. */
export function partLabel(group: number, content: LessonContent): string {
  return `Part ${group + 1} of ${content.groups.length}`;
}

/**
 * The step to save for resuming, or null to clear the saved step. Once the
 * audit is passed the lesson is finished, so nothing is saved and reopening it
 * (or reloading on the outro) starts at the intro. Until then the current step
 * is saved, and clampResume brings a saved outro back to the audit.
 */
export function stepToSave(index: number, auditPassed: boolean): number | null {
  return auditPassed ? null : index;
}

/** Params for the lesson_step event. */
export function stepEventParams(lessonId: string, step: Step | undefined, index?: number, total?: number) {
  const params: Record<string, string | number | undefined> = { lesson_id: lessonId, step_kind: step?.kind };
  // step_index (1-based) shows exactly where learners stop; GA4 needs it registered as a custom dimension
  if (index !== undefined) params.step_index = index + 1;
  if (total !== undefined) params.step_total = total;
  return params;
}

/** Params for the lesson_beat event: one per beat revealed on a concept card (1-based). */
export function beatEventParams(lessonId: string, stepIndex: number, beat: number, beats: number) {
  return { lesson_id: lessonId, step_index: stepIndex + 1, beat_index: beat, beat_total: beats };
}

/** Params for the lesson_audit_complete event. */
export function auditEventParams(lessonId: string, score: number, total: number, passed: boolean) {
  return { lesson_id: lessonId, score, total, passed: passed ? 1 : 0 };
}
