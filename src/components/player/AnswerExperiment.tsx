"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import type { AnswerExample, WalkthroughExample } from "@/lib/lesson-types";
import { FOCUS } from "./ui";
import styles from "./AnswerExperiment.module.css";

export function AnswerExperiment({ example }: { example: AnswerExample }) {
  const [picked, setPicked] = useState<number | null>(null);
  const result = picked === null ? null : example.choices[picked];

  return (
    <figure className={styles.lab}>
      <figcaption>
        <span className={styles.label}>Try it · {example.activity ?? "Simulated search"}</span>
        <p className={styles.title}>{example.question}</p>
        <p className={styles.hint}>{example.instruction}</p>
      </figcaption>
      <div className={styles.choices}>
        {example.choices.map((choice, i) => (
          <button key={choice.label} type="button" aria-pressed={picked === i}
            onClick={() => setPicked(i)} className={`${styles.choice} ${FOCUS}`}>
            <strong><span aria-hidden="true">{String.fromCharCode(65 + i)}</span>{choice.label}</strong>
            {choice.passage}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 400 26" preserveAspectRatio="none" className={styles.wires} aria-hidden="true">
        {example.choices.map((choice, i) => (
          <path key={choice.label} data-active={picked === i} pathLength="1"
            d={`M${i ? 300 : 100} 0 C${i ? 300 : 100} 20 200 6 200 26`} />
        ))}
      </svg>
      <div className={styles.answer} role="status" aria-atomic="true">
        <div key={picked} className={styles.appear}>
          <strong className={styles.answerLabel}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M10 2Q11 11 20 12Q11 13 10 22Q9 13 0 12Q9 11 10 2M20 0Q20 4 24 4Q20 4 20 8Q20 4 16 4Q20 4 20 0" />
            </svg>
            {result ? (example.activity ? "Result" : "Example answer") : "Choose a card to see the result"}
          </strong>
          {result && (
            <>
              <p>{result.response} {result.citation && <span className={styles.source}>[1] {result.citation}</span>}</p>
              <p className={styles.feedback}>{result.feedback}</p>
            </>
          )}
        </div>
      </div>
    </figure>
  );
}

/** A learner-controlled timeline. A stage stays on screen until the learner changes it. */
export function SearchSequence({ example, conceptId }: { example: WalkthroughExample; conceptId: string }) {
  const [index, setIndex] = useState(0);
  const [visited, setVisited] = useState([0]);
  const step = example.steps[index];
  const pageCount = Math.max(...example.steps.map(s => s.pages ?? 0));
  const last = example.steps.length - 1;

  function select(i: number) {
    setIndex(i);
    if (visited.includes(i)) return;
    setVisited([...visited, i]);
    if (visited.length === last) trackEvent("example_walkthrough_done", { concept_id: conceptId });
  }

  return (
    <figure className={styles.lab}>
      <figcaption className={styles.title}>{example.title}</figcaption>
      <div className={styles.timeline}>
        <span aria-hidden="true" style={{ transform: `scaleX(${index / last})` }} />
        {example.steps.map((s, i) => (
          <button key={s.label} type="button" onClick={() => select(i)} aria-label={`Step ${i + 1}. ${s.label}`}
            aria-current={i === index ? "step" : undefined} data-filled={i <= index} className={FOCUS}>
            {i + 1}
          </button>
        ))}
      </div>
      <div className={styles.stage} aria-live="polite" aria-atomic="true">
        {step.pages !== undefined && (
          <div className={styles.pages} aria-hidden="true">
            {Array.from({ length: pageCount }, (_, i) => (
              <svg key={i} viewBox="0 0 22 26" data-selected={i < (step.pages ?? 0)}
                style={{ transitionDelay: `${i * 22}ms` }}>
                <path d="M2 1h12l6 6v18H2Z" fill="currentColor" />
                <path d="M14 1v6h6M6 12h10M6 16h10M6 20h6" fill="none" stroke="white" strokeWidth="1.5" />
              </svg>
            ))}
          </div>
        )}
        <div key={index} className={styles.appear}>
          <strong>{step.label}</strong>
          <p>{step.text}</p>
          {step.code && <p className={styles.excerpt}>{step.code}</p>}
          {index === last && <p className={styles.hint}>{example.note}</p>}
        </div>
      </div>
      <button type="button" className={`${styles.advance} ${FOCUS}`} onClick={() => select(index === last ? 0 : index + 1)}>
        {index === last ? "↻ Replay" : `${example.steps[index + 1].label} →`}
      </button>
    </figure>
  );
}
