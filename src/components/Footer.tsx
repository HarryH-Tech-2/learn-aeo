import Link from "next/link";
import { SITE } from "@/lib/site";
import BrandMark from "@/components/BrandMark";
import FooterNewsletter from "@/components/FooterNewsletter";
import FooterHorizon from "@/components/FooterHorizon";
import { researchPath } from "@/lib/industry-guides";
import { TOOLS, toolPath } from "@/lib/tools";
import { FIRST_LESSON_PATH } from "@/lib/lesson-catalog";

// Footer links: only pages that exist on the Learn AEO site. Tools come from the catalog, so a tool shows up here
// the day it goes live.
const GROUPS = [
  {
    title: "Course",
    links: [
      { href: "/course", label: "The course" },
      { href: FIRST_LESSON_PATH, label: "Free lesson" },
      { href: "/aeo-certification", label: "Certification" },
      { href: "/pricing", label: "Pricing" },
      { href: "/get-started", label: "Get started" },
      { href: "/leaderboard", label: "Leaderboard" },
    ],
  },
  {
    title: "Free tools",
    links: [
      { href: "/tools", label: "All tools" },
      ...TOOLS.filter((t) => t.status === "live").map((t) => ({ href: toolPath(t.slug), label: t.name })),
    ],
  },
  {
    title: "Learn",
    links: [
      { href: "/blog", label: "Blog" },
      { href: "/course#industry-guides", label: "Industry guides" },
      { href: researchPath, label: "AI citation research" },
      { href: "/glossary", label: "AEO glossary" },
      { href: "/blog/what-is-aeo", label: "What is AEO?" },
      { href: "/blog/how-to-optimize-for-aeo", label: "How to optimize for AEO" },
      { href: "/blog/aeo-vs-seo-vs-geo", label: "AEO vs SEO vs GEO" },
      { href: "/blog/get-cited-in-google-ai-overviews", label: "Get cited in AI Overviews" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export default function Footer() {
  return (
    // Always dark, in both themes (hero-media pins the dark tokens).
    <footer id="footer" className="site-footer hero-media relative overflow-hidden">
      <div className="footer-content relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-12 md:pt-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,30%)_1fr] lg:gap-14 xl:gap-24">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark className="w-11 h-11 rounded-xl ring-1 ring-blue-300/25" />
              <span className="text-[1.7rem] font-bold tracking-tight text-white">{SITE.name}</span>
            </Link>
            <p className="text-base text-sand-200 mt-4 max-w-md leading-relaxed text-pretty">
              Learn how ChatGPT, Perplexity and Google AI Overviews pick their sources, and how to become one.
            </p>
            <div className="mt-6">
              <FooterNewsletter />
            </div>
          </div>

          <nav aria-label="Footer" className="columns-2 gap-x-5 md:flex md:justify-between md:gap-x-6 md:pt-2">
            {GROUPS.map((g) => (
              <div key={g.title} className="break-inside-avoid max-md:even:pt-8">
                <h2 className="text-[.78rem] uppercase tracking-[.14em] font-bold text-gold-400 mb-4">{g.title}</h2>
                <ul className="space-y-2">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-[.94rem] text-sand-200 hover:text-cyan-400 transition-colors"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex items-center gap-2 sm:gap-5 border-t border-gold-500/20 pt-5 text-xs min-[360px]:text-sm">
          <p className="text-sand-300 mr-auto">
            &copy; {new Date().getFullYear()} {SITE.name}
          </p>
          <FooterHorizon />
          <a href="#top" className="inline-flex items-center gap-2 font-semibold text-gold-300 hover:text-cyan-400 transition-colors">
            Back to top
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 14V2m-5 5 5-5 5 5" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
