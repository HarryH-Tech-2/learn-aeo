import Link from "next/link";

const sources = [
  { title: "Brand mentions", path: "/glossary/brand-mention" },
  { title: "Citations in AI answers", path: "/glossary/citation" },
  { title: "Share of Voice Tracker", path: "/tools/share-of-voice-tracker" },
];

export default function HeroAnswer() {
  return (
    <section className="hero-answer" aria-label="Example AI answer with sources">
      <div className="hero-answer-query">
        <svg viewBox="0 0 24 24" className="hero-answer-query-icon" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="m15.5 15.5 5 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
        <span>How do I measure AI visibility?</span>
      </div>
      <div className="hero-answer-body">
        <p className="hero-answer-label">Example answer</p>
        <p className="hero-answer-text">
          Ask the same questions each month. Count how many answers name your brand
          <sup className="hero-answer-cite hero-answer-cite-first">1</sup> and how many link to your site
          <sup className="hero-answer-cite">2</sup>. Compare those numbers with your competitors’ results
          <sup className="hero-answer-cite">3</sup>.
        </p>
        <p className="hero-answer-label">Explore the sources</p>
        <ol className="hero-answer-sources">
          {sources.map(({ title, path }, index) => (
            <li key={path}>
              <Link href={path} className="hero-answer-source">
                <span className="hero-answer-source-n">{index + 1}</span>
                {title}
                <span className="ml-auto text-cyan-400" aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
