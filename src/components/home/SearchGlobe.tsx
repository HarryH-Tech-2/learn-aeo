"use client";

import { useEffect, useRef, useState } from "react";
import GoogleLogo from "@/components/GoogleLogo";

/** The baked-in glows of globe.webp (x, y in its 1440x1080 pixels); a twinkle is laid over each one. */
const SPARKS = [
  [912, 88], [304, 180], [221, 249], [1327, 288], [1310, 375], [1182, 456], [257, 623], [128, 705], [112, 792],
  [416, 821], [527, 992], [1135, 899], [1217, 830], [659, 272], [489, 469], [604, 434], [590, 560], [953, 634],
  [746, 834], [938, 839],
];

/** Degrees per second of the ring's own slow turn: one lap in 96s. */
const DRIFT = 360 / 96;

/**
 * The globe with the engine icons on a ring around it. The ring turns slowly by itself and can be dragged
 * around the globe (mouse: from anywhere on the artwork; touch: from an icon, so the page still scrolls).
 * A flick keeps its speed for a moment, then the ring settles back to its drift. With reduced motion the
 * ring only moves while dragged.
 */
export default function SearchGlobe() {
  const globe = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = globe.current!;
    const drift = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : DRIFT;
    const root = document.documentElement.classList;
    let spin = 0, speed = 0, visible = false, frame = 0, last = 0;
    let dragging = false, grabAngle = 0, moved = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (!dragging) {
        // like the other decorative animations, the drift waits for theme.ts to mark the page anim-ready
        const target = root.contains("anim-ready") ? drift : 0;
        speed += (target - speed) * Math.min(1, dt * 3);
        spin += speed * dt;
      }
      el.style.setProperty("--spin", `${spin.toFixed(2)}deg`);
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      setInView(visible);
      cancelAnimationFrame(frame);
      if (visible) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    observer.observe(el);

    // The orbit is an ellipse (the circle squashed to 3/4 height), so undo the squash to get the ring's angle
    const angleAt = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      const x = e.clientX - (box.left + box.width / 2);
      const y = e.clientY - (box.top + box.height / 2);
      return Math.atan2(y / 0.75, x) * 180 / Math.PI;
    };
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      if (e.pointerType !== "mouse" && !(e.target as Element).closest(".engine-logo")) return;
      dragging = true;
      speed = 0;
      grabAngle = angleAt(e);
      moved = performance.now();
      el.setPointerCapture(e.pointerId);
      el.setAttribute("data-dragging", "");
      e.preventDefault();
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const angle = angleAt(e);
      const delta = ((angle - grabAngle + 540) % 360) - 180;
      const now = performance.now();
      const dt = Math.max((now - moved) / 1000, 0.001);
      speed = speed * 0.6 + (delta / dt) * 0.4;
      spin += delta;
      grabAngle = angle;
      moved = now;
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      el.removeAttribute("data-dragging");
      // held still before letting go: no flick
      speed = performance.now() - moved > 100 ? 0 : Math.max(-360, Math.min(360, speed));
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div ref={globe} className="search-globe" data-orbiting={inView}>
      <GlobeArtwork />
    </div>
  );
}

function GlobeArtwork() {
  return (
    <div role="img" aria-label="ChatGPT, Meta Muse, Google, Gemini, Claude, ChatGPT Dots, Perplexity and Microsoft around a globe, with an example citation for your site">
      <img alt="" src="/hero/globe.webp" width={1440} height={1080} fetchPriority="high" draggable={false} />
      {SPARKS.map(([x, y], i) => (
        <i
          key={i}
          className="globe-spark"
          aria-hidden="true"
          style={{ left: `${(x / 14.4).toFixed(2)}%`, top: `${(y / 10.8).toFixed(2)}%`, animationDuration: `${2.6 + (i * 7 % 5) * 0.55}s`, animationDelay: `${-(i * 13 % 9) * 0.47}s` }}
        />
      ))}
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
