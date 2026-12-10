import Link from "next/link";
import type { ReactNode } from "react";
import { lessonPath } from "@/lib/lesson-catalog";
import type { ProgressStatus, LessonView } from "@/lib/lesson-progress";

const STATUS: Record<ProgressStatus, { label: string; badge: string; card: string; num: string }> = {
  done: {
    label: "Completed",
    badge: "text-gold-400 border-gold-500/40 bg-gold-500/10",
    card: "border-gold-500/40",
    num: "bg-gold-500 text-obsidian border-gold-500",
  },
  next: {
    label: "Up next",
    badge: "text-cyan border-cyan/40 bg-cyan/10",
    card: "border-cyan/60",
    num: "bg-cyan text-obsidian border-cyan",
  },
  open: {
    label: "Open",
    badge: "text-sand-300 border-sand-500/40",
    card: "border-sand-500/30",
    num: "bg-obsidian-lighter text-sand-200 border-sand-500/50",
  },
  locked: {
    label: "Locked",
    badge: "text-sand-400 border-sand-500/30 bg-obsidian-lighter",
    card: "border-sand-500/20",
    num: "bg-obsidian-lighter text-sand-400 border-sand-500/30",
  },
  "coming-soon": {
    label: "Coming soon",
    badge: "text-sand-500 border-sand-500/20 border-dashed",
    card: "border-sand-500/20 border-dashed opacity-70",
    num: "bg-obsidian text-sand-500 border-sand-500/30",
  },
};

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan";

function Card({ d, children }: { d: LessonView; children: ReactNode }) {
  const s = STATUS[d.progressStatus];
  const base = `lesson-card block min-w-0 rounded-xl border bg-obsidian-light p-4 sm:p-5 transition-colors ${s.card}`;
  if (d.progressStatus === "coming-soon") return <div className={base}>{children}</div>;
  const href = d.progressStatus === "locked" ? "/pricing" : lessonPath(d.id);
  return (
    <Link href={href} className={`${base} hover:bg-obsidian-lighter ${FOCUS}`}>
      {children}
    </Link>
  );
}

/** Every lesson in the course, in order, with where the learner stands on each. */
export default function LessonList({ lessons }: { lessons: LessonView[] }) {
  return (
    <ol className="relative space-y-4" aria-label="Course lessons">
      <span aria-hidden="true" className="absolute left-5 top-5 bottom-5 w-px bg-sand-500/25" />
      {lessons.map((d) => {
        const s = STATUS[d.progressStatus];
        return (
          <li key={d.id} data-lesson={d.id} className="relative flex gap-4 items-start">
            <span
              aria-hidden="true"
              className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border font-display text-base font-bold ${s.num}`}
            >
              {d.order}
            </span>
            <div className="min-w-0 flex-1">
              <Card d={d}>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <p className="font-sans text-[13px] font-medium text-sand-400">
                    Lesson {d.order}
                  </p>
                  <span className={`font-sans text-xs font-medium rounded-full border px-2.5 py-0.5 ${s.badge}`}>{s.label}</span>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-sand-100 mb-1">{d.title}</h3>
                <p className="font-sans text-sm text-sand-400 mb-2">{d.summary}</p>
                <p className="font-sans text-xs text-sand-500">
                  <span className="capitalize">{d.level}</span> · {d.minutes} min
                  {d.progressStatus === "done" && d.bestScore !== null
                    ? ` · Best score ${d.bestScore}${d.auditTotal !== null ? ` of ${d.auditTotal}` : ""}`
                    : ""}
                  {d.progressStatus === "next" && d.started ? " · In progress" : ""}
                </p>
              </Card>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
