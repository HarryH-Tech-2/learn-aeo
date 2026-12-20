import FaqList from "@/components/FaqList";
import type { Metadata } from "next";
import Link from "next/link";
import LessonDiagram from "@/components/lesson/LessonDiagram";
import IndustryLinks from "@/components/IndustryLinks";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { breadcrumbSchema, courseSchema, faqSchema } from "@/lib/schema";
import { FIRST_LESSON_PATH, LESSON_CATALOG, courseParts, lessonPath } from "@/lib/lesson-catalog";
import { PLANS, PLAN_IDS, formatPlanPrice, planPeriodLabel } from "@/lib/plans";
import { AUTHOR } from "@/lib/author";

// The course's own page (navbar "Course"): what it covers, who it is for, how a lesson works, and what it costs.
// Lesson names, counts and minutes come from the catalog, prices from the plan catalog: nothing is typed twice.

export const metadata: Metadata = pageMetadata({
  title: "AEO course: answer engine optimization training",
  description:
    `Online AEO course for marketers who know SEO: ${LESSON_CATALOG.length} hands-on lessons on how AI search picks sources, schema and measurement. Certificate included.`,
  path: "/course",
});

const TOTAL_MINUTES = LESSON_CATALOG.reduce((n, l) => n + l.minutes, 0);
const HOURS = Math.round((TOTAL_MINUTES / 60) * 2) / 2;

const LEVEL_LABEL: Record<string, string> = { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" };


const WHO = [
  {
    title: "You know SEO",
    body: "You can read a robots.txt file and you know what a canonical is. The course starts from there, not from what a search engine is.",
  },
  {
    title: "You're asked about AI search",
    body: "A client or your boss wants to know why ChatGPT recommends a competitor. You want an answer built on the platforms' own documentation, not hype.",
  },
  {
    title: "You'd rather practice than watch",
    body: "Every lesson has checks, a hands-on exercise and an audit. You work on real files and passages, not slides.",
  },
];

const HOW = [
  { step: "Learn", body: "Short concept cards, each with the sources it relies on and the date they were checked." },
  { step: "Check", body: "A quick check after each group of concepts, so you know it went in before you move on." },
  { step: "Practice", body: "A hands-on exercise: trace an answer through an engine, fix a robots.txt file, rewrite a passage answer-first." },
  { step: "Audit", body: "Each lesson ends with an audit that tests what you learned. Pass every audit to earn your certificate." },
];

/** "$100 as one payment, $60 per year or $10 per month", from the plan catalog. */
const PRICE_LIST = (() => {
  const parts = PLAN_IDS.map((id) => {
    const p = PLANS[id];
    return `${formatPlanPrice(p, "USD")} ${p.mode === "payment" ? "as one payment" : planPeriodLabel(p)}`;
  });
  return parts.length > 1 ? `${parts.slice(0, -1).join(", ")} or ${parts[parts.length - 1]}` : parts[0];
})();

const FAQS = [
  {
    question: "How much does the AEO course cost?",
    answer: `Lesson 1 is free. Full access is ${PRICE_LIST}. Every plan unlocks all ${LESSON_CATALOG.length} lessons and the certificate.`,
  },
  {
    question: "Do I get an AEO certification?",
    answer:
      "Yes. Pass the audit at the end of every lesson and you can download a certificate with your name and a public link anyone can use to verify it.",
  },
  {
    question: "Does it cover GEO as well as AEO?",
    answer:
      "Yes. Generative engine optimization (GEO) and answer engine optimization (AEO) are two labels for mostly the same work: getting your pages used and cited by AI search tools like ChatGPT, Perplexity and Google AI Overviews. The course teaches that work, whichever name you use.",
  },
  {
    question: "Do I need to know SEO first?",
    answer:
      "The basics, yes: crawling, indexing, titles and links. The course builds on SEO rather than teaching it from scratch, because most of AEO is SEO with a different scoreboard.",
  },
  {
    question: "How long does the course take?",
    answer: `About ${HOURS} hours in total. Each of the ${LESSON_CATALOG.length} lessons takes ${Math.min(...LESSON_CATALOG.map((l) => l.minutes))} to ${Math.max(...LESSON_CATALOG.map((l) => l.minutes))} minutes, and your place is saved, so you can stop and come back.`,
  },
  {
    question: "Is the first lesson really free?",
    answer: "Yes. Lesson 1 is free with a sign-in and no card. It covers how AI answers get built and how sources get chosen.",
  },
  {
    question: "Will this guarantee my brand gets cited?",
    answer:
      "No, and nothing honestly can: no one controls what an AI tool writes. The course teaches what the platforms document, how to remove the things that stop you being used, and how to measure whether changes work.",
  },
];

export default function CoursePage() {
  const parts = courseParts();
  return (
    <main className="grain-overlay">
      <JsonLd
        data={[
          courseSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Course", path: "/course" },
          ]),
          faqSchema(FAQS, absoluteUrl("/course")),
        ]}
      />
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-5 pb-9 md:pt-10 md:pb-16 lg:pt-40 lg:pb-20">
        <div aria-hidden="true" className="course-hero-glow" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav aria-label="Breadcrumb" className="flex justify-center items-center gap-2 mb-6 md:mb-8 font-body text-sm text-sand-500">
            <Link href="/" className="hover:text-gold-400 transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-sand-400">Course</span>
          </nav>
          <p className="font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] sm:tracking-[0.18em] text-cyan-400 mb-3 md:mb-5">Self-paced · Certificate included</p>
          <h1 className="font-display text-[clamp(1.875rem,9vw,2.5rem)] sm:text-5xl md:text-6xl font-bold text-sand-100 leading-[1.08] tracking-tight text-balance mb-4 md:mb-6">
            The AEO course: get your brand into <span className="text-gradient-gold whitespace-nowrap">AI answers</span>
          </h1>
          <p className="font-body text-base sm:text-lg md:text-xl text-sand-300 leading-relaxed max-w-3xl mx-auto mb-6 md:mb-10 text-pretty">
            Learn how ChatGPT, Perplexity and Google AI Overviews choose sources. Practice answer engine optimization
            (AEO, also called GEO) in {LESSON_CATALOG.length} interactive lessons for marketers who know SEO.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link href={FIRST_LESSON_PATH} className="btn-primary px-8 py-3.5">
              Start lesson 1 free
            </Link>
            <Link href="/pricing" className="btn-secondary px-8 py-3.5">
              See pricing
            </Link>
          </div>
          <a href="#syllabus" className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-gold-500 hover:underline">
            View syllabus
            <svg aria-hidden="true" className="size-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 2v12m-5-5 5 5 5-5" />
            </svg>
          </a>
        </div>
      </section>

      {/* Who it's for */}
      <section aria-labelledby="who" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        <h2 id="who" className="font-display text-[1.65rem] leading-tight sm:text-3xl md:text-4xl font-bold text-sand-100 mb-5 md:mb-10 text-center">Who it&rsquo;s for</h2>
        <div className="grid gap-3 md:gap-5 md:grid-cols-3">
          {WHO.map((w) => (
            <div key={w.title} className="card-ancient rounded-2xl p-5 md:p-6">
              <h3 className="font-display text-xl font-bold text-gold-400 mb-3">{w.title}</h3>
              <p className="font-body text-base text-sand-300 leading-relaxed">{w.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Syllabus */}
      <section aria-labelledby="syllabus" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        <p className="font-body text-xs uppercase tracking-[0.25em] text-cyan-500 mb-3 text-center">Syllabus</p>
        <h2 id="syllabus" className="scroll-mt-12 lg:scroll-mt-36 font-display text-[1.65rem] leading-tight sm:text-3xl md:text-4xl font-bold text-sand-100 mb-4 text-center">
          {parts.length} parts, {LESSON_CATALOG.length} lessons
        </h2>
        <p className="font-body text-base sm:text-lg text-sand-400 text-center text-balance max-w-2xl mx-auto mb-8 md:mb-12">
          Work through the lessons in order, or jump to the one you need.
        </p>
        <ol className="space-y-10">
          {parts.map(({ part, number, lessons }) => (
            <li key={part.title}>
              <div className="flex flex-col gap-1 mb-2 sm:flex-row sm:items-baseline sm:gap-3 sm:mb-4">
                <span className="font-display text-xs sm:text-sm font-bold text-cyan-400 uppercase tracking-[0.16em]">Part {number}</span>
                <h3 className="font-display text-2xl font-bold text-sand-100">{part.title}</h3>
              </div>
              <p className="font-body text-sand-400 mb-5">{part.summary}</p>
              <ol className="grid gap-4">
                {lessons.map((l) => (
                  <li key={l.id} className="course-lesson">
                    <span aria-hidden="true" className="course-lesson-num">{l.order}</span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-cyan-500">Lesson {l.order}</span>
                        {l.status === "live" && <span className="course-free-tag">{l.isFree ? "Free lesson" : "Preview available"}</span>}
                      </div>
                      <h4 className="font-display text-xl leading-snug font-bold text-sand-100 mb-2">
                        {l.status === "live" ? (
                          <Link href={lessonPath(l.id)} className="text-gold-500 underline underline-offset-4 decoration-gold-500/30 hover:decoration-current">{l.title}</Link>
                        ) : (
                          l.title
                        )}
                      </h4>
                      <p className="flex flex-wrap items-center gap-2 font-body text-sm text-sand-400">
                        <span>{LEVEL_LABEL[l.level] ?? l.level}</span>
                        <span aria-hidden="true">·</span>
                        <span>{l.minutes} min</span>
                      </p>
                      <p className="font-body text-base text-sand-300 leading-relaxed mt-3">{l.description}</p>
                    </div>
                    <LessonDiagram order={l.order} compact />
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ol>
      </section>

      {/* How a lesson works */}
      <section aria-labelledby="how" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        <h2 id="how" className="font-display text-[1.65rem] leading-tight sm:text-3xl md:text-4xl font-bold text-sand-100 mb-5 md:mb-10 text-center">How a lesson works</h2>
        <ol className="grid gap-3 md:gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOW.map((h, i) => (
            <li key={h.step} className="card-ancient rounded-2xl p-5 md:p-6">
              <span className="font-display text-sm font-bold text-cyan-400">0{i + 1}</span>
              <h3 className="font-display text-xl font-bold text-sand-100 mt-2 mb-3">{h.step}</h3>
              <p className="font-body text-base text-sand-300 leading-relaxed">{h.body}</p>
            </li>
          ))}
        </ol>
        <p className="font-body text-base text-sand-400 text-center mt-8">
          Finish all {LESSON_CATALOG.length} and download a certificate with your name on it, with a link anyone can use to verify it.{" "}
          <Link href="/aeo-certification" className="text-cyan-400 underline underline-offset-4">About the AEO certification</Link>
        </p>
      </section>

      {/* Pricing summary */}
      <section aria-labelledby="price" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        <h2 id="price" className="font-display text-[1.65rem] leading-tight sm:text-3xl md:text-4xl font-bold text-sand-100 mb-3 text-center">What it costs</h2>
        <p className="font-body text-base sm:text-lg text-sand-400 text-center mb-5 md:mb-10">Lesson 1 is free. Every plan unlocks the whole course.</p>
        <div className={`grid gap-3 md:gap-5 ${PLAN_IDS.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {PLAN_IDS.map((id) => {
            const p = PLANS[id];
            return (
              <div key={id} className={`card-ancient rounded-2xl p-5 md:p-6 text-center ${p.featured ? "course-plan-featured" : ""}`}>
                {p.featured && <p className="font-body text-xs uppercase tracking-[0.2em] text-cyan-400 mb-2">Best value</p>}
                <h3 className="font-display text-xl font-bold text-sand-100">{p.name}</h3>
                <p className="font-display text-4xl font-bold text-sand-100 mt-3">{formatPlanPrice(p, "USD")}</p>
                <p className="font-body text-sm text-sand-400 mb-3">{planPeriodLabel(p)}</p>
                <p className="font-body text-base text-sand-300">{p.tagline}</p>
              </div>
            );
          })}
        </div>
        <p className="text-center mt-8">
          <Link href="/pricing" className="font-body text-cyan-400 underline underline-offset-4">Compare plans and what&rsquo;s included</Link>
        </p>
      </section>

      <IndustryLinks />

      {/* Author */}
      <section aria-labelledby="author" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h2 id="author" className="font-display text-2xl font-bold text-sand-100 mb-4">Who writes it</h2>
        <p className="font-body text-lg text-sand-300 leading-relaxed">
          {AUTHOR.bio}{" "}
          <Link href={AUTHOR.path} className="text-cyan-400 underline underline-offset-4">More about the course</Link>.
        </p>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        <h2 id="faq" className="faq-heading">Frequently asked questions</h2>
        <FaqList items={FAQS} />
      </section>

      {/* Closing CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 text-center">
        <div className="course-cta">
          <h2 className="font-display text-[1.65rem] leading-tight sm:text-3xl md:text-4xl font-bold text-sand-100 mb-4">Start with the free lesson</h2>
          <p className="font-body text-lg text-sand-300 mb-8">See how an AI answer gets built, in about {LESSON_CATALOG[0].minutes} minutes.</p>
          <Link href={FIRST_LESSON_PATH} className="btn-primary px-8 py-3.5">
            Start lesson 1 free
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
