import type { DissectExample } from "@/lib/lesson-types";
import CodeBlock from "./CodeBlock";
import { SourceLink } from "./ConceptCard";
import { EYEBROW, HEADING, PROSE } from "./ui";

/** A real-world example, taken apart point by point. */
export default function ExampleDissect({ example }: { example: DissectExample }) {
  const { title, context, excerpt, points, source } = example;
  return (
    <article className="space-y-7">
      <header className="space-y-2">
        <p className={EYEBROW}>Real-world example</p>
        <h2 className={HEADING}>{title}</h2>
      </header>

      <p className={PROSE}>{context}</p>

      {excerpt.kind === "code" ? (
        <CodeBlock language={excerpt.language} code={excerpt.code} caption={excerpt.caption} />
      ) : (
        <blockquote className="max-w-[68ch] border-l-2 border-cyan-500 py-1 pl-5 font-display text-xl leading-relaxed text-sand-100 sm:text-2xl">
          “{excerpt.text}”
        </blockquote>
      )}

      <section>
        <h3 className="mb-3 font-sans text-sm font-semibold text-sand-100">Explore the example</h3>
        <ol className="space-y-3">
          {points.map((p, i) => (
            <li key={p.label}>
              <details open={i === 0} className="lesson-outline-card group">
                <summary>
                  <span aria-hidden="true" className="lesson-part-number">0{i + 1}</span>
                  <span className="flex-1 font-semibold text-sand-100">{p.label}</span>
                  <span aria-hidden="true" className="text-xl text-cyan-400 motion-safe:transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className={`${PROSE} px-5 pb-5 sm:pl-[5.1rem]`}>{p.text}</p>
              </details>
            </li>
          ))}
        </ol>
      </section>

      <p className="max-w-[68ch] font-sans text-sm leading-relaxed">
        <span className="text-sand-400">Source: </span>
        <SourceLink source={source} />
      </p>
    </article>
  );
}
