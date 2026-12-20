import Link from "next/link";
import { lessonMeta } from "@/lib/lesson-catalog";
import { TOOLS, toolPath, type ToolMeta } from "@/lib/tools";

function ToolCard({ tool }: { tool: ToolMeta }) {
  const live = tool.status === "live";
  const lesson = lessonMeta(tool.lessonId);
  const inner = (
    <>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-700">
        {tool.advanced ? "Advanced · " : !tool.practice ? "Optional · " : ""}Lesson {lesson?.order}
      </p>
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="font-display text-2xl text-sand-100">{tool.name}</h3>
        {!live && (
          <span className="shrink-0 font-body text-[11px] tracking-[0.15em] uppercase text-sand-500 border border-sand-500/30 rounded-full px-2.5 py-1">
            Coming soon
          </span>
        )}
      </div>
      <p className="font-body text-sm text-sand-400 leading-relaxed">{tool.summary}</p>
      {live && <p className="mt-4 font-body text-sm font-semibold text-gold-400">Open the tool</p>}
    </>
  );
  return live ? (
    <Link href={toolPath(tool.slug)} className={`card-ancient block rounded-2xl p-5 sm:p-6 hover:border-gold-500/40 ${tool.slug === "aeo-website-audit" ? "sm:col-span-2 border-blue-400/50" : ""}`}>
      {inner}
    </Link>
  ) : (
    <div className="card-ancient p-6 opacity-80">{inner}</div>
  );
}

/** Show the main activities in lesson order, then the optional tools. */
export default function ToolsSection() {
  const core = TOOLS.filter(t => t.practice && !t.advanced);
  const extra = TOOLS.filter(t => !t.practice || t.advanced);
  return (
    <>
      <section aria-labelledby="practice-tools">
        <h2 id="practice-tools" className="mb-5 text-2xl font-bold">Practice by lesson</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {core.map(tool => <ToolCard key={tool.slug} tool={tool} />)}
        </div>
      </section>
      {extra.length > 0 && (
        <section aria-labelledby="extra-tools" className="mt-12">
          <h2 id="extra-tools" className="mb-5 text-2xl font-bold">Further exploration</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {extra.map(tool => <ToolCard key={tool.slug} tool={tool} />)}
          </div>
        </section>
      )}
    </>
  );
}
