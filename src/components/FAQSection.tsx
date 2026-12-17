"use client";

import FaqList from "@/components/FaqList";
import { useFreeCourseGuest } from "@/components/useFreeCourseGuest";
import { PLANS, formatPlanPrice } from "@/lib/plans";
import { LESSON_CATALOG, titleMidSentence } from "@/lib/lesson-catalog";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

// What the free-unlock test's free group reads instead (src/lib/access-test.ts); the FAQ schema keeps the real answer.
const FREE_PRICING_ANSWER =
  "For you, the whole course is free: make an account and every live lesson, and the certificate when you finish, open on it, with nothing to pay.";

const PRICING_QUESTION = "How does pricing work?";

// Course facts come from the catalog (src/lib/lesson-catalog.ts), prices from src/lib/plans.ts, and the refund and
// discount terms from the Terms of Service (src/app/terms/TermsContent.tsx), so the answers never drift from them.
const FIRST = LESSON_CATALOG[0];
const LIVE = LESSON_CATALOG.filter((l) => l.status === "live");
const SOON = LESSON_CATALOG.filter((l) => l.status === "coming-soon");
const MINUTES = LESSON_CATALOG.map((l) => l.minutes);
const TOTAL = LESSON_CATALOG.length;

function orderRange(lessons: readonly { order: number }[]): string {
  if (lessons.length === 1) return `Lesson ${lessons[0].order}`;
  return `Lessons ${lessons[0].order} to ${lessons[lessons.length - 1].order}`;
}

const faqs = [
  {
    question: "What is answer engine optimization (AEO)?",
    answer:
      "AEO is the work of making your pages easy for AI search tools (ChatGPT search, Perplexity, Google AI Overviews and AI Mode, Copilot, Claude) to reach, understand and cite when they answer a question. It builds on SEO rather than replacing it: a page an engine cannot crawl or index is a page it cannot cite.",
  },
  {
    question: "How is AEO different from SEO?",
    answer:
      "SEO wins you a place in a list of results. AEO wins you a place inside an answer: a link the engine cites, or your brand named in the text it writes. The foundations carry over, but what gets used is often a single passage rather than a whole page, and part of what engines know about you comes from sites you do not control.",
  },
  {
    question: "Who is the course for?",
    answer:
      "Marketers who already know SEO basics: in-house, agency or freelance. You do not need to code, though you will read robots.txt files and JSON-LD snippets and decide what they should say.",
  },
  {
    question: "Do I need to know SEO first?",
    answer:
      "You should know the basics: what crawling and indexing are, and what a title tag and a sitemap do. The course does not teach them again; it starts where they stop.",
  },
  {
    question: "What is in the course?",
    answer: `${TOTAL} lessons: ${LESSON_CATALOG.map((l) => titleMidSentence(l.title)).join(", ")}. Each lesson mixes short explanations with checks, hands-on exercises and an audit at the end.`,
  },
  {
    question: "Are all the lessons out yet?",
    answer:
      SOON.length === 0
        ? `Yes. All ${TOTAL} lessons are live.`
        : `Not yet. ${orderRange(LIVE)} are live now: ${LIVE.map((l) => l.title).join(", ")}. ${orderRange(SOON)} are coming soon, and both plans include every lesson as it opens.`,
  },
  {
    question: "What is free?",
    answer: `Lesson ${FIRST.order}, ${FIRST.title}, is free once you sign in with Google or your email address. No card is needed.`,
  },
  {
    question: "How long does it take?",
    answer: `Each lesson takes about ${Math.min(...MINUTES)} to ${Math.max(...MINUTES)} minutes. It is self-paced, so you can do one in a lunch break or several in a sitting, and your progress is saved as you go.`,
  },
  {
    question: "Do I get a certificate?",
    answer: `Yes. Once you have completed all ${TOTAL} lessons you can download a Learn AEO certificate with your name on it, ready to share on LinkedIn.`,
  },
  {
    question: PRICING_QUESTION,
    answer: `Lifetime access is a single payment of ${formatPlanPrice(PLANS.lifetime, "USD")} (${formatPlanPrice(PLANS.lifetime, "GBP")}), with no recurring charges. If you would rather not pay up front, the Yearly plan is ${formatPlanPrice(PLANS.yearly, "USD")} (${formatPlanPrice(PLANS.yearly, "GBP")}) a year and the Monthly plan ${formatPlanPrice(PLANS.monthly, "USD")} (${formatPlanPrice(PLANS.monthly, "GBP")}) a month; you can cancel either any time from your account. Payments are handled by Stripe.`,
  },
  {
    question: "Can I get a refund?",
    answer:
      "Yes. There is a 14-day money-back guarantee: if you are unhappy with the course within 14 days of buying it, email us and we will refund you in full. A Yearly or Monthly plan can be canceled at any time, and your access runs to the end of the period you have paid for.",
  },
  {
    question: "Is there a discount?",
    answer:
      "If you are visiting from a country with lower purchasing power, a percentage discount is offered automatically and applied at checkout.",
  },
];

const topics = [
  { id: "getting-started", label: "Getting started", items: faqs.slice(0, 4) },
  { id: "course", label: "Lessons and certificate", items: faqs.slice(4, 9) },
  { id: "pricing", label: "Pricing and refunds", items: faqs.slice(9) },
];

export default function FAQSection() {
  const freeGuest = useFreeCourseGuest();
  return (
    <section id="faq" className="home-width home-faq" aria-labelledby="faq-title">
      <div className="faq-intro">
        <h2 id="faq-title" className="home-heading">Frequently asked questions</h2>
        <nav aria-label="Question topics">
          {topics.map(topic => (
            <a key={topic.id} href={`#faq-${topic.id}`}>{topic.label}<span aria-hidden="true">↓</span></a>
          ))}
        </nav>
        <p>Still have a question? <a href="#contact">Write to us</a></p>
      </div>
      <div className="faq-groups">
        {topics.map((topic, index) => (
          <div key={topic.id} id={`faq-${topic.id}`} role="group" aria-label={topic.label}>
            <FaqList openFirst={index === 0} items={topic.items.map(item =>
              freeGuest && item.question === PRICING_QUESTION ? { ...item, answer: FREE_PRICING_ANSWER } : item
            )} />
          </div>
        ))}
      </div>
      <JsonLd data={faqSchema(faqs, absoluteUrl("/"))} />
    </section>
  );
}
