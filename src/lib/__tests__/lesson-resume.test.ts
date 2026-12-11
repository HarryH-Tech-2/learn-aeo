import { describe, expect, it } from "vitest";
import { parseResumeState, pickResume, withResumeStep } from "../lesson-resume";

describe("lesson resume state", () => {
  it("keeps only whole, non-negative step numbers", () => {
    expect(parseResumeState({ a: 3, b: -1, c: 1.5, d: "4", e: 0 })).toEqual({ a: 3, e: 0 });
    expect(parseResumeState(null)).toEqual({});
    expect(parseResumeState([1, 2])).toEqual({});
  });

  it("sets one lesson's step and leaves the others alone", () => {
    const state = { a: 3, b: 5 };
    expect(withResumeStep(state, "a", 4)).toEqual({ a: 4, b: 5 });
    expect(withResumeStep(state, "a", null)).toEqual({ b: 5 });
    expect(state).toEqual({ a: 3, b: 5 });
  });

  it("resumes at the further place", () => {
    expect(pickResume(null, null)).toBeNull();
    expect(pickResume(2, null)).toBe(2);
    expect(pickResume(null, 6)).toBe(6);
    expect(pickResume(7, 3)).toBe(7);
  });
});
