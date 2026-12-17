"use client";

/**
 * The pricing page's FAQ, with FAQPage schema. Prices are read from src/lib/plans.ts (formatPlanPrice), never
 * typed here, so they always match the cards and Stripe.
 */
import FaqList from "@/components/FaqList";
import { useFreeCourseGuest } from "@/components/useFreeCourseGuest";
import { PLANS, formatPlanPrice } from "@/lib/plans";
import { LESSON_CATALOG } from "@/lib/lesson-catalog";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

const both = (plan: (typeof PLANS)[keyof typeof PLANS]) => `${formatPlanPrice(plan, "USD")} (${formatPlanPrice(plan, "GBP")})`;
const MONTHS_TO_LIFETIME = Math.round(PLANS.lifetime.usd / PLANS.monthly.usd);
const LIVE_COUNT = LESSON_CATALOG.filter((l) => l.status === "live").length;
const MINUTES = LESSON_CATALOG.map((l) => l.minutes);

const faqs = [
  {
    question: "Is Lifetime really a one-time payment?",
    answer: `Yes. You pay ${both(PLANS.lifetime)} once and keep the full course for good: every lesson, including each new one as it's released, and the certificate when you finish. No recurring charge.`,
  },
  {
    question: "How does the Monthly plan work?",
    answer: `The full course for ${both(PLANS.monthly)} a month, for people who would rather not pay up front. Cancel any time from your account page; your progress is kept if you come back. ${MONTHS_TO_LIFETIME} months costs the same as Lifetime, so if you know you'll finish, Lifetime is the better deal.`,
  },
  {
    question: "How does the Yearly plan work?",
    answer: `The full course for ${both(PLANS.yearly)} a year: half the price of twelve monthly payments, for people who want time to work through it without paying for Lifetime. It renews each year until you cancel from your account page.`,
  },
  {
    question: "Can I try a lesson before I buy?",
    answer: "Yes. The first lesson is completely free with a free account. Work through it to get a feel for the teaching before you pay anything.",
  },
  {
    question: "What exactly does 'lifetime access' cover?",
    answer:
      LIVE_COUNT === LESSON_CATALOG.length
        ? `All ${LESSON_CATALOG.length} lessons and their exercises, any new lessons we add as AI search changes, and the certificate. No extra charges, no upgrade tiers.`
        : `Every lesson and exercise on the site now (${LIVE_COUNT} of the ${LESSON_CATALOG.length} lessons are live), each remaining lesson as it opens, any new lessons we add as AI search changes, and the certificate. No extra charges, no upgrade tiers.`,
  },
  {
    question: "Do I need any prior knowledge?",
    answer: "You should know SEO basics: crawling, indexing, title tags and sitemaps. The course does not teach those again. It starts from how ChatGPT and other AI search tools pick their sources and builds up from there.",
  },
  {
    question: "How long does it take to complete the course?",
    answer: `Each lesson takes about ${Math.min(...MINUTES)} to ${Math.max(...MINUTES)} minutes. It's entirely self-paced, so you can go faster or slower, and your progress is saved as you go.`,
  },
  {
    question: "Will new lessons be added?",
    answer: "Yes. New lessons are added as AI search changes. Lifetime includes every current and future lesson at no extra cost.",
  },
  {
    question: "Do you offer refunds?",
    answer: "If you're unhappy with the course within 14 days of purchase, contact us and we'll refund you in full.",
  },
];

// The free-unlock test's free group (src/lib/access-test.ts) is not asked to buy, so the buying questions give way
// to one about the free course. (The FAQ schema below keeps the full list for crawlers.)
const PAID_ONLY = new Set(["Is Lifetime really a one-time payment?", "How does the Monthly plan work?", "Can I try a lesson before I buy?", "What exactly does 'lifetime access' cover?", "Do you offer refunds?"]);
const FREE_FAQ = { question: "Is the course really free?", answer: "For you, the whole course is free: make an account and every live lesson, and the certificate when you finish, open on it, with nothing to pay." };

export default function PricingFAQ() {
  const freeGuest = useFreeCourseGuest();
  const shown = freeGuest ? [FREE_FAQ, ...faqs.filter((f) => !PAID_ONLY.has(f.question))] : faqs;

  return (
    <section id="faq">
      <h2 className="faq-heading">Frequently asked questions</h2>
      <FaqList items={shown} />
      <JsonLd data={faqSchema(faqs, absoluteUrl("/pricing"))} />
    </section>
  );
}
