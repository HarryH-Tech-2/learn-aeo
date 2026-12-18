"use client";

import { useEffect, useRef, useState } from "react";
import GoogleLogo from "@/components/GoogleLogo";

export default function SearchGlobe() {
  const globe = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const label = paused ? "Resume icon movement" : "Pause icon movement";

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(globe.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={globe} className="search-globe" data-orbiting={inView && !paused}>
      <GlobeArtwork />
      <button type="button" className="globe-control" aria-label={label} title={label} onClick={() => setPaused(p => !p)}>
        <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d={paused ? "M5 3v14l12-7Z" : "M5 3h3.5v14H5zM11.5 3H15v14h-3.5z"} />
        </svg>
      </button>
    </div>
  );
}

function GlobeArtwork() {
  return (
    <div role="img" aria-label="ChatGPT, Meta Muse, Google, Gemini, Claude, ChatGPT Dots, Perplexity and Microsoft around a globe, with an example citation for your site">
      <img alt="" src="/hero/globe.webp" width={1440} height={1080} fetchPriority="high" />
      <span className="engine-logo engine-chat" aria-hidden="true">
        <svg viewBox="-25 -25 50 50" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinejoin="round">
          {Array.from({ length: 6 }, (_, i) => (
            <path key={i} transform={`rotate(${i * 60})`} d="M-7 4V-9l11.5-6.64a10.5 10.5 0 0 1 15.75 9.1v2.04" />
          ))}
        </svg>
      </span>
      <span className="engine-logo engine-muse" aria-hidden="true" title="Meta Muse">
        <svg viewBox="0 0 48 48" fill="none" stroke="#2575ff" strokeWidth="5.5" strokeLinecap="round">
          <path d="M4 37C8 21 14 8 18 9S15 35 18 35 29 6 34 8 27 39 35 39Q39 39 44 28" />
        </svg>
      </span>
      <span className="engine-logo engine-google"><GoogleLogo className="w-full" /></span>
      <span className="engine-logo engine-gemini" aria-hidden="true" title="Gemini">
        <svg viewBox="0 0 40 40">
          <linearGradient id="gemini-star" x2=".9" y2="1">
            <stop stopColor="#f58aca" /><stop offset=".52" stopColor="#9885ff" /><stop offset="1" stopColor="#52d9ff" />
          </linearGradient>
          <path d="M20 0A22 22 0 0 0 40 20 22 22 0 0 0 20 40 22 22 0 0 0 0 20 22 22 0 0 0 20 0" fill="url(#gemini-star)" />
        </svg>
      </span>
      <span className="engine-logo engine-perplexity" aria-hidden="true">
        <svg viewBox="0 0 40 42" fill="none" stroke="#54e1e3" strokeWidth="1.9" strokeLinejoin="round">
          <path d="M20 0v42M8 14V3l12 11L32 3v11M8 31H2V14h36v17h-6M8 26l12-12 12 12v13L20 28 8 39Z" />
        </svg>
      </span>
      <span className="engine-logo engine-claude" aria-hidden="true">
        <svg viewBox="-21 -21 42 42" fill="#ff9c70">
          {Array.from({length: 14}, (_, i) => (
            <path key={i} d="M-2 0 -1.4 -18 Q0 -21 2 -19 L2 0Z" transform={`rotate(${i * 360 / 14}) scale(1 ${i % 3 ? 1 : 0.84})`} />
          ))}
        </svg>
      </span>
      <span className="engine-logo engine-dots" aria-hidden="true" title="ChatGPT Dots">
        <svg viewBox="0 0 60 48" fill="currentColor">
          <circle cx="17" cy="8" r="5" fill="#69dcf9" />
          <circle cx="30" cy="8" r="5" fill="#ad9dff" />
          <circle cx="43" cy="8" r="5" fill="#ffa985" />
          <text x="30" y="41" textAnchor="middle" fontSize="29" fontWeight="650" letterSpacing="-1.2">dots</text>
        </svg>
      </span>
      <span className="engine-logo engine-microsoft" aria-hidden="true" title="Microsoft">
        <svg viewBox="0 0 42 42">
          <path fill="#f35325" d="M0 0h20v20H0z" /><path fill="#81bc06" d="M22 0h20v20H22z" />
          <path fill="#05a6f0" d="M0 22h20v20H0z" /><path fill="#ffba08" d="M22 22h20v20H22z" />
        </svg>
      </span>
      <div className="globe-citation" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="#a3caff" strokeWidth="1.6">
          <circle cx="12" cy="12" r="10" /><ellipse cx="12" cy="12" rx="4.4" ry="10" /><path d="M2 12h20" />
        </svg>
        yoursite.com
        <span>
          <svg viewBox="0 0 20 20" fill="currentColor">
            <circle cx="10" cy="10" r="9"/><path d="m6 10 3 3 5-6" fill="none" stroke="#093536" strokeWidth="2" />
          </svg>
          Cited
        </span>
      </div>
    </div>
  );
}
