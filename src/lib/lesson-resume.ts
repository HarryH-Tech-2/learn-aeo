// Where a signed-in learner stopped in each lesson, kept on their account (GameState, game "lesson-resume") as
// well as in localStorage, so the place is still there on another device or after the browser is cleared.
// Learners do come back (the nurture email says "your place is saved"), and a restart from the intro on a new
// device undoes that. The state is { [lessonId]: stepIndex }; a finished lesson has no entry.

export const RESUME_GAME = "lesson-resume";

export type ResumeState = Record<string, number>;

const isStep = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v) && v >= 0;

/** The saved state as a clean map: anything that is not a step index is dropped. */
export function parseResumeState(raw: unknown): ResumeState {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out: ResumeState = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) if (isStep(v)) out[k] = v;
  return out;
}

/** The state with this lesson's step set, or removed when `step` is null (the lesson is finished). */
export function withResumeStep(state: ResumeState, lessonId: string, step: number | null): ResumeState {
  const next = { ...state };
  if (step === null) delete next[lessonId];
  else next[lessonId] = step;
  return next;
}

/** The further of the two saved places, or null when neither has one. */
export function pickResume(local: number | null, server: number | null): number | null {
  if (local === null) return server;
  if (server === null) return local;
  return Math.max(local, server);
}
