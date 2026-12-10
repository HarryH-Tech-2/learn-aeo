import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { breadcrumbSchema, courseSchema, faqSchema } from "@/lib/schema";
import { FIRST_LESSON_PATH, LESSON_CATALOG, lessonPath } from "@/lib/lesson-catalog";
import { CERTIFICATE } from "@/lib/certificate";

// /aeo-certification: what the Learn AEO certificate is, how to earn it, and what it does and doesn't prove.
// Searchers ask for "answer engine optimization certification"; this answers them plainly. Lesson names and counts
// come from the catalog. The pass mark (60% per lesson audit) is in src/lib/pass-mark.ts: keep the copy in step.

const LESSONS = LESSON_CATALOG.length;
const HOURS = Math.round((LESSON_CATALOG.reduce((n, l) => n + l.minutes, 0) / 60) * 2) / 2;

export const metadata: Metadata = pageMetadata({
  title: "AEO certification: the Learn AEO certificate",
  description: `Earn an answer engine optimization (AEO) certificate by passing all ${LESSONS} Learn AEO lesson audits: what it covers, how it's verified and what it proves.`,
  path: "/aeo-certification",
});

const STEPS = [
  {
    title: "Work through the lessons",
    body: `${LESSONS} lessons, about ${HOURS} hours in all. Lesson 1 is free; the rest come with any paid plan.`,
  },
  {
    title: "Pass each lesson's audit",
    body: "Every lesson ends with an audit on what it taught. Score at least 60% to complete the lesson. You can retake an audit.",
  },
  {
    title: "Download your certificate",
    body: "When all lessons are complete, your certificate opens with your name, the issue date and a verification link.",
  },
  {
    title: "Share it",
    body: "Add it to your LinkedIn profile in one click, or send the verification link to a client or employer.",
  },
];

const FAQS = [
  {
    question: "Is there an official AEO certification?",
    answer:
      "No. Answer engine optimization is an industry label, not a regulated profession, and no standards body or AI company certifies it. Every AEO certificate, ours included, shows that you finished a particular course and passed its assessments.",
  },
  {
    question: "How do I get the Learn AEO certificate?",
    answer: `Complete all ${LESSONS} lessons by passing each lesson's audit with a score of at least 60%. Your certificate then opens on your account with your name, the issue date and a link anyone can use to verify it.`,
  },
  {
    question: "Can someone check that my certificate is real?",
    answer:
      "Yes. Each certificate carries its own verification link on learnaeo.com. Anyone who opens it sees the name on the certificate and the date it was issued.",
  },
  {
    question: "Is the certificate accredited?",
    answer:
      "No. It is a certificate of completion from Learn AEO, not an accredited qualification. Treat it as evidence that you worked through the material and passed the audits; the work you do on real sites is the stronger proof.",
  },
  {
    question: "What does it cost?",
    answer:
      "The certificate is included with every paid plan at no extra charge. Lesson 1 is free, so you can see how the lessons and audits work before you pay.",
  },
];

export default function AeoCertificationPage() {
  return (
    <main className="grain-overlay">
      <JsonLd
        data={[
          courseSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Course", path: "/course" },
            { name: "AEO certification", path: "/aeo-certification" },
          ]),
          faqSchema(FAQS, absoluteUrl("/aeo-certification")),
        ]}
      />
      <Navbar />

      <section className="relative overflow-hidden pt-32 pb-12 md:pt-40 md:pb-16">
        <div aria-hidden="true" className="course-hero-glow" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav aria-label="Breadcrumb" className="flex justify-center items-center gap-2 mb-8 font-body text-sm text-sand-500">
            <Link href="/" className="hover:text-gold-400 transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/course" className="hover:text-gold-400 transition-colors">Course</Link>
            <span aria-hidden="true">/</span>
            <span className="text-sand-400">AEO certification</span>
          </nav>
          <p className="font-body text-xs sm:text-sm uppercase tracking-[0.25em] text-cyan-400 mb-5">AEO certification</p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-sand-100 leading-[1.05] mb-6">
            Get certified in <span className="text-gradient-gold">answer engine optimization</span>
          </h1>
          <p className="font-body text-lg md:text-xl text-sand-300 leading-relaxed max-w-3xl mx-auto mb-10">
            The Learn AEO certificate shows you finished all {LESSONS} lessons of our AEO course and passed every
            lesson audit. It carries your name, the issue date and a link anyone can use to verify it.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href={FIRST_LESSON_PATH} className="btn-primary px-8 py-3.5">
              Start lesson 1 free
            </Link>
            <Link href="/course" className="btn-secondary px-8 py-3.5">
              See the course
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="The certificate" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <figure>
          <Image
            src={CERTIFICATE.src}
            alt="The Learn AEO certificate of completion, with space for the learner's name, the issue date and a verification link"
            width={2000}
            height={1414}
            sizes="(min-width: 896px) 832px, 100vw"
            className="w-full h-auto rounded-xl border border-gold-700/30 shadow-2xl"
          />
          <figcaption className="font-body text-sm text-sand-400 text-center mt-3">
            The certificate, before your name, issue date and verification link are added.
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="how" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 id="how" className="font-display text-3xl md:text-4xl font-bold text-sand-100 mb-10 text-center">
          How to earn it
        </h2>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="card-ancient p-6">
              <span className="font-display text-sm font-bold text-cyan-400">0{i + 1}</span>
              <h3 className="font-display text-xl font-bold text-sand-100 mt-2 mb-3">{s.title}</h3>
              <p className="font-body text-base text-sand-300 leading-relaxed">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="covers" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 id="covers" className="font-display text-3xl md:text-4xl font-bold text-sand-100 mb-4 text-center">
          What the certificate covers
        </h2>
        <p className="font-body text-lg text-sand-400 text-center max-w-2xl mx-auto mb-10">
          To earn it you pass an audit on each of these lessons.
        </p>
        <ol className="grid gap-3 sm:grid-cols-2">
          {LESSON_CATALOG.map((l) => (
            <li key={l.id} className="card-ancient px-5 py-4 flex items-baseline gap-3">
              <span className="font-display text-sm font-bold text-cyan-400 shrink-0">{String(l.order).padStart(2, "0")}</span>
              <span className="font-body text-base text-sand-200">
                {l.isFree ? (
                  <Link href={lessonPath(l.id)} className="hover:text-cyan-400 underline underline-offset-2">{l.title}</Link>
                ) : (
                  l.title
                )}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="proves" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 id="proves" className="font-display text-3xl md:text-4xl font-bold text-sand-100 mb-6 text-center">
          What it proves, and what it doesn&rsquo;t
        </h2>
        <div className="font-body text-lg text-sand-300 leading-relaxed space-y-4">
          <p>
            There is no official AEO certification. Answer engine optimization is an industry label, and no standards
            body or AI company certifies anyone in it. Any AEO certificate, ours included, shows that you finished a
            course and passed its assessments.
          </p>
          <p>
            Ours shows that you passed an audit on each of the {LESSONS} lessons: how answer engines choose sources,
            crawler access, citable writing, structured data, authority, platform differences, measurement and running
            an AEO program, plus the advanced playbooks. It doesn&rsquo;t show that you can get a page cited. No one
            controls what an AI tool writes, so the stronger proof is the work you do on real sites.
          </p>
          <p>
            Comparing options? Our guide to the{" "}
            <Link href="/blog/best-aeo-courses" className="text-cyan-400 underline underline-offset-4">best AEO courses</Link>{" "}
            lists which ones offer a certificate and what each costs.
          </p>
        </div>
      </section>

      <section aria-labelledby="faq" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 id="faq" className="font-display text-3xl md:text-4xl font-bold text-sand-100 mb-8 text-center">Questions</h2>
        <div className="space-y-3">
          {FAQS.map((f) => (
            <details key={f.question} className="card-ancient p-5 group">
              <summary className="font-display text-lg font-bold text-sand-100 cursor-pointer list-none flex justify-between gap-4">
                {f.question}
                <span aria-hidden="true" className="text-cyan-400 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="font-body text-base text-sand-300 leading-relaxed mt-3">{f.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 text-center">
        <div className="course-cta">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-sand-100 mb-4">Start with the free lesson</h2>
          <p className="font-body text-lg text-sand-300 mb-8">
            See how the lessons and audits work before you pay anything.
          </p>
          <Link href={FIRST_LESSON_PATH} className="btn-primary px-8 py-3.5">
            Start lesson 1 free
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
