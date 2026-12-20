import IndustryLinks from "@/components/IndustryLinks";
import Navbar from "@/components/Navbar";
import JsonLd from "@/components/JsonLd";
import { courseSchema } from "@/lib/schema";
import HeroSection, { type HeroVariant } from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import LessonsPreview from "@/components/LessonsPreview";
import Link from "next/link";
import { AnswerExperiment } from "@/components/player/AnswerExperiment";
import { LESSON_1 } from "@/lib/content/lesson-1";
import { FIRST_LESSON_ID, FIRST_LESSON_PATH } from "@/lib/lesson-catalog";
import { practiceTools, toolPath } from "@/lib/tools";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

function LessonSample() {
  const [audit] = practiceTools(FIRST_LESSON_ID);
  if (!LESSON_1.warmup) return null;
  return (
    <section id="tools" aria-labelledby="sample-title" className="home-width scroll-mt-28 grid gap-5 py-8 lg:grid-cols-[2fr_3fr] lg:grid-rows-[auto_1fr] lg:gap-x-12">
      <div className="lg:pt-16">
        <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Lesson 1 preview</p>
        <h2 id="sample-title" className="home-heading mt-3">Which page would you cite?</h2>
        <p className="mt-3 max-w-lg text-base leading-relaxed text-sand-300 sm:text-lg">
          Choose a source and see how one sentence changes the answer.
        </p>
      </div>
      <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <AnswerExperiment example={LESSON_1.warmup} />
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 self-start">
        <Link className="btn-primary" href={FIRST_LESSON_PATH}>Start lesson 1 free</Link>
        {audit && <Link className="inline-flex min-h-11 items-center font-semibold text-blue-700 hover:underline" href={toolPath(audit.slug)}>
          Audit your own page <span aria-hidden="true" className="ml-1">→</span>
        </Link>}
      </div>
    </section>
  );
}

export default function HomePage({ hero }: { hero: HeroVariant }) {
  return (
    <main className="grain-overlay">
      <JsonLd data={courseSchema()} />
      <Navbar lightHero={hero === "path"} />
      <HeroSection variant={hero} />
      <FeaturesSection />
      <LessonSample />
      <LessonsPreview />
      <PricingSection />
      <IndustryLinks />
      <FAQSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
