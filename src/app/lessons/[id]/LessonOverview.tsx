import Link from "next/link";
import type { LiveLesson } from "@/lib/lessons";
import type { Source } from "@/lib/lesson-types";
import { AUTHOR } from "@/lib/author";
import { practiceTools, toolPath } from "@/lib/tools";

/** Every source the lesson cites (concept cards and the worked example), each URL once, in order of first use. */
export function lessonSources(lesson: LiveLesson): Source[] {
  const seen = new Set<string>();
  const all = [...lesson.content.groups.flatMap((g) => g.concepts.flatMap((k) => k.sources)), lesson.content.example.source];
  return all.filter((s) => !seen.has(s.url) && seen.add(s.url));
}

/**
 * What a lesson covers, rendered on the server: its description and each concept with its one-line
 * answer. It is the lesson's readable text for anyone (or any crawler) that doesn't run the player,
 * and a summary under it for those who do. Every live lesson renders it: for a paid lesson it is the public preview
 * (with the intro, the exercise brief and the sources), while the lesson itself stays behind /api/lessons/[id].
 */
export default function LessonOverview({ lesson }: { lesson: LiveLesson }) {
  const sources = lessonSources(lesson);
  const tools = practiceTools(lesson.id);
  const { groups, intro, exercise, example, audit } = lesson.content;
  const chevron = (
    <svg aria-hidden="true" className="shrink-0 text-cyan-400 motion-safe:transition-transform group-open:rotate-180"
      width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );

  return (
    <section aria-labelledby="lesson-overview" className="mx-auto mt-12 max-w-3xl font-sans text-sand-300 [overflow-wrap:anywhere]">
      <header className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-400">Lesson outline</p>
          <p className="text-sm text-sand-400">
            By <Link href={AUTHOR.path} className="underline underline-offset-4 hover:text-cyan-400">{AUTHOR.name}</Link>
          </p>
        </div>
        <h2 id="lesson-overview" className="scroll-mt-36 mt-2 font-display text-3xl font-bold text-sand-100">
          What this lesson covers
        </h2>
        <p className="lesson-preview-intro mt-3 font-semibold text-sand-200">{intro}</p>
        <p className="mt-3 leading-relaxed">{lesson.description}</p>
      </header>

      <div className="space-y-3">
        {groups.map((g, i) => (
          <details key={g.id} open={i === 0} className="lesson-outline-card group">
            <summary>
              <span className="lesson-part-number"><span className="sr-only">Part </span>0{i + 1}</span>
              <span className="flex-1">
                <span className="block text-lg font-bold leading-snug text-sand-100">{g.title}</span>
                <span className="text-sm text-sand-400">{g.concepts.length} ideas · {g.check.length} quick questions</span>
              </span>
              {chevron}
            </summary>
            <dl className="lesson-ideas">
              {g.concepts.map((k) => (
                <div key={k.id}>
                  <dt className="font-semibold text-sand-100">{k.term}</dt>
                  <dd className="mt-1 text-[0.94rem] leading-relaxed">{k.summary}</dd>
                </div>
              ))}
            </dl>
          </details>
        ))}
      </div>

      <section className="lesson-practice mt-6 rounded-2xl p-5 sm:p-7">
        <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.12em] text-[#abd7ff]">
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 4H4v17h16V4h-4M8 3h8v4H8zM8 14l3 3 5-6" />
          </svg>
          Hands-on exercise · {exercise.steps.length} steps
        </div>
        <h3 className="mt-3 font-display text-2xl font-bold text-white">{exercise.title}</h3>
        <p className="mt-2 leading-relaxed">{exercise.brief}</p>
        <div className="mt-5 grid gap-4 border-t border-white/20 pt-4 text-sm sm:grid-cols-[2fr_1fr]">
          <p><strong className="mb-1 block text-white">Worked example</strong>{example.title}</p>
          <p><strong className="mb-1 block text-white">Final audit</strong>{audit.length} questions</p>
        </div>
      </section>

      {tools.length > 0 && (
        <section id="site-practice" aria-labelledby="practice-heading" className="mt-6 scroll-mt-28 rounded-2xl border border-blue-200 bg-blue-50 p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Optional practice</p>
          <h3 id="practice-heading" className="mt-1 text-2xl font-bold tracking-tight text-sand-100">Try it on your own site</h3>
          {tools.map(tool => (
            <div key={tool.slug} className="mt-3 [&+div]:border-t [&+div]:border-blue-200 [&+div]:pt-4">
              {tool.advanced && <h4 className="mb-1 font-semibold text-sand-100">Advanced practice</h4>}
              <p className="leading-relaxed">{tool.practice}</p>
              <a className="mt-1 inline-flex min-h-11 items-center gap-1.5 font-semibold text-blue-700 hover:underline"
                href={toolPath(tool.slug)} target="_blank" rel="noopener">
                Open {tool.name} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          ))}
        </section>
      )}

      <details className="lesson-outline-card group mt-6">
        <summary>
          <span className="flex-1 font-semibold text-sand-100">Sources and further reading</span>
          <span className="text-sm text-sand-400">{sources.length} links</span>
          {chevron}
        </summary>
        <ul className="divide-y divide-sand-500/20 px-5 pb-2 text-sm">
          {sources.map((src) => (
            <li key={src.url}>
              <a href={src.url} rel="noopener" target="_blank"
                className="flex items-center justify-between gap-3 py-3 text-sand-100 hover:text-cyan-400">
                <span>{src.title}<span className="mt-1 block text-sand-400">{src.publisher}</span></span>
                <span aria-hidden="true" className="text-lg text-cyan-400">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </details>
      <a href="#lesson-start" className="mt-6 inline-block text-sm font-semibold text-cyan-400 hover:underline">
        ↑ Back to lesson
      </a>
    </section>
  );
}
