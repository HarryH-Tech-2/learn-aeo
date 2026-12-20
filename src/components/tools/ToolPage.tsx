import FaqList from "@/components/FaqList";
import type { ReactNode } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, webApplicationSchema } from "@/lib/schema";
import { TOOL_RELATED, toolPath, type ToolMeta } from "@/lib/tools";
import { getTerm } from "@/lib/glossary";
import { getPostBySlug } from "@/lib/blog-posts";
import { absoluteUrl } from "@/lib/site";
import { lessonMeta, lessonPath } from "@/lib/lesson-catalog";

export type ToolFaq = { question: string; answer: string };

/**
 * The shared shape of every free tool page (spec "Free tools"): an answer-first intro, the tool,
 * its course activity, how it works and an FAQ with FAQPage schema.
 */
export default function ToolPage({
  tool,
  intro,
  children,
  howItWorks,
  faqs,
}: {
  tool: ToolMeta;
  intro: ReactNode;
  children: ReactNode;
  howItWorks: ReactNode;
  faqs: ToolFaq[];
}) {
  const lesson = lessonMeta(tool.lessonId);
  // Glossary terms by their name, posts by their title; a path that no longer resolves is skipped.
  const related = (TOOL_RELATED[tool.slug] ?? []).flatMap((href) => {
    const [, kind, slug] = href.split("/");
    const label = kind === "glossary" ? getTerm(slug)?.term : getPostBySlug(slug)?.title;
    return label ? [{ href, label }] : [];
  });
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Tools", path: "/tools" },
    { name: tool.name, path: toolPath(tool.slug) },
  ];
  return (
    <main className="grain-overlay">
      <JsonLd data={[webApplicationSchema(tool), faqSchema(faqs, absoluteUrl(toolPath(tool.slug))), breadcrumbSchema(crumbs)]} />
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 lg:pt-28 pb-20">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 mb-8 font-body text-sm text-sand-500">
          <Link href="/" className="hover:text-gold-400 transition-colors">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/tools" className="hover:text-gold-400 transition-colors">Tools</Link>
          <span aria-hidden="true">/</span>
          <span className="text-sand-400">{tool.name}</span>
        </nav>

        <p className="font-body text-xs uppercase tracking-[0.3em] text-cyan-500 mb-4">Free tool</p>
        <h1 className="font-display text-4xl md:text-5xl font-light text-sand-100 mb-6">{tool.name}</h1>
        <div className="font-body text-lg text-sand-300 leading-relaxed space-y-4 max-w-3xl mb-10">{intro}</div>

        <section aria-label={tool.name} className="mb-8">{children}</section>

        {lesson && (
          <section className="mb-12 rounded-2xl border border-blue-200 bg-blue-50 p-5 sm:p-7">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-700">
              {tool.advanced ? "Advanced practice" : tool.practice ? "Practice with the course" : "Related lesson"}
            </p>
            <h2 className="text-xl font-bold tracking-tight">Lesson {lesson.order} · {lesson.title}</h2>
            <p className="mt-2 leading-relaxed text-sand-300">{tool.practice ?? lesson.summary}</p>
            <Link href={lessonPath(lesson.id)} className="mt-3 inline-block font-semibold text-blue-700 hover:underline">
              {lesson.isFree ? "Start lesson 1 free" : `View lesson ${lesson.order}`} <span aria-hidden="true">→</span>
            </Link>
          </section>
        )}

        <section className="mb-16">
          <h2 className="font-display text-3xl font-light text-sand-100 mb-5">How it works</h2>
          <div className="font-body text-sand-400 leading-relaxed space-y-4 max-w-3xl">{howItWorks}</div>
        </section>

        {related.length > 0 && (
          <section className="mb-16">
            <h2 className="font-display text-3xl font-light text-sand-100 mb-5">Related reading</h2>
            <ul className="font-body text-sand-300 space-y-2 list-disc pl-6">
              {related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="text-cyan-400 underline underline-offset-4">{r.label}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mb-16">
          <h2 className="faq-heading">Frequently asked questions</h2>
          <FaqList items={faqs} />
        </section>

      </div>
      <Footer />
    </main>
  );
}
