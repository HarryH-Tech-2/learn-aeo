import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GetStartedContent from "./GetStartedContent";
import { PLANS, formatPlanPrice } from "@/lib/plans";
import { LESSON_CATALOG, lessonPath } from "@/lib/lesson-catalog";
import { pageMetadata } from "@/lib/seo";

const FIRST = LESSON_CATALOG[0];

export const metadata: Metadata = pageMetadata({
  title: "Start learning AEO: lesson 1 is free",
  description:
    `Sign in free and start lesson 1 of the Learn AEO answer engine optimization course. Unlock the rest for a one-time ${formatPlanPrice(PLANS.lifetime, "USD")} payment or ${formatPlanPrice(PLANS.monthly, "USD")} a month.`,
  path: "/get-started",
});

export default function GetStartedPage() {
  return (
    <main className="grain-overlay min-h-screen flex flex-col">
      <Navbar />
      <div className="mx-auto max-w-6xl w-full px-5 lg:px-8 pt-6 lg:pt-36 pb-16 grid items-center gap-8 lg:grid-cols-2">
        <section>
          <p className="font-semibold text-gold-500 mb-3">Free first lesson · {FIRST.minutes} minutes</p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-sand-100">Start learning answer engine optimization</h1>
          <p className="mt-5 text-lg text-sand-300">Already know SEO? Follow a question from search to a cited answer, then practice telling a brand mention from a citation.</p>
          <Link className="inline-block mt-4 text-gold-500 underline underline-offset-4" href={lessonPath(FIRST.id)}>Preview lesson 1 · {FIRST.title}</Link>
        </section>
        <GetStartedContent />
        <section className="lg:col-span-2 border-t border-sand-500/25 pt-6 text-sand-300">
          <h2 className="text-xl font-bold text-sand-100">What comes after lesson 1?</h2>
          <p className="mt-2 max-w-3xl">The full course includes {LESSON_CATALOG.length} lessons with exercises, audits and a certificate when you pass every audit. Explore the syllabus and compare current prices before choosing a plan.</p>
          <div className="flex gap-6 mt-4 text-gold-500 underline underline-offset-4">
            <Link href="/course#syllabus">Explore all lessons</Link>
            <Link href="/pricing">Compare plans</Link>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
