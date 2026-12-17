"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { FIRST_LESSON_PATH, LESSON_CATALOG, TOTAL_MINUTES, courseParts } from "@/lib/lesson-catalog";
import { trackEvent } from "@/lib/analytics";
import { useAuthModal } from "@/components/AuthModal";
import HeroAnswer from "@/components/home/HeroAnswer";
import HeroBackdrop from "@/components/home/HeroBackdrop";
import SearchGlobe from "@/components/home/SearchGlobe";

export type HeroVariant = "globe" | "answer" | "path";

const facts = [
  { icon: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14", label: `${LESSON_CATALOG.length} lessons` },
  { icon: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2", label: `${Math.floor(TOTAL_MINUTES / 60)}h ${TOTAL_MINUTES % 60}m` },
  { icon: "M19 9A7 7 0 1 1 5 9a7 7 0 1 1 14 0M8 15l-1 7 5-3 5 3-1-7", label: "Certificate on completion" },
];

function Icon({ path }: { path: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}

function CoursePath() {
  return (
    <ol className="hero-path">
      {courseParts().map(({ number, part, lessons }) => (
        <li key={part.title}>
          <a href={`#part-${number}`}>
            <span>0{number}</span>
            <strong>{part.title}</strong>
            <small>{lessons.reduce((total, lesson) => total + lesson.minutes, 0)} min</small>
            <Icon path="M6 18 18 6M7 6h11v11" />
          </a>
        </li>
      ))}
    </ol>
  );
}

export default function HeroSection({ variant = "globe" }: { variant?: HeroVariant }) {
  const { data: session } = useSession();
  const { openAuthModal } = useAuthModal();

  return (
    <section className={`home-hero relative overflow-hidden ${variant === "path" ? "hero-light" : "hero-media"}`}>
      {variant === "answer" && <HeroBackdrop />}
      <div className="home-hero-grid home-width relative">
        <div className="home-hero-copy">
          <h1 className="hero-title">
            {variant === "answer" ? <>How AI chooses <span>what to cite</span></>
              : variant === "path" ? <>From SEO to <span>AI search</span></>
              : <>Answer engine <span>optimization</span></>}
          </h1>
          <p className="hero-subtitle">
            {variant === "globe"
              ? "In this course for marketers, learn how ChatGPT, Perplexity and Google AI Overviews choose sources and how to make your content easier to find, trust and cite."
              : "Build on your SEO skills with a hands-on course in answer engine optimization. Audit your site, write citable passages and measure your visibility in AI answers."}
          </p>
          <div className="home-hero-actions">
            {session ? (
              <Link href="/dashboard" className="hero-cta">
                Continue the course <Icon path="M4 12h16m-7-7 7 7-7 7" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => {
                  trackEvent("free_lesson_cta", { location: "hero" });
                  openAuthModal({ next: FIRST_LESSON_PATH });
                }}
                className="hero-cta"
              >
                Start lesson 1 free <Icon path="M4 12h16m-7-7 7 7-7 7" />
              </button>
            )}
            <a href="#lessons" className="hero-cta-secondary">
              <Icon path="M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5" />
              View curriculum
            </a>
          </div>
          <ul className="home-hero-facts">
            {facts.map(({ icon, label }) => <li key={label}><Icon path={icon} />{label}</li>)}
          </ul>
        </div>
        <div className="home-hero-visual">
          {variant === "globe" ? <SearchGlobe /> : variant === "path" ? <CoursePath /> : <HeroAnswer />}
        </div>
      </div>
    </section>
  );
}
