"use client";

import { useEffect, useId, useRef, useState } from "react";

// Coordinates in the bottom 1440 × 240 of the horizon artwork.
const routes = [
  { path: "M-14 246 Q145 42 334 177", duration: 8, delay: -3 },
  { path: "M155 213 Q399 -48 614 151", duration: 11, delay: -7 },
  { path: "M334 177 Q446 99 526 214", duration: 6, delay: -1 },
  { path: "M988 180 Q741 -89 526 214", duration: 12, delay: -4 },
  { path: "M614 151 Q772 60 857 221", duration: 8, delay: -6 },
  { path: "M1270 209 Q1016 -40 857 221", duration: 10, delay: -2 },
  { path: "M988 180 Q1225 32 1470 242", duration: 11, delay: -8 },
];
const hubs = [[155,213], [334,177], [526,214], [614,151], [857,221], [988,180], [1270,209]];

export default function FooterHorizon() {
  const id = useId();
  const art = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const label = paused ? "Resume footer animation" : "Pause footer animation";

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(art.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="footer-horizon" aria-hidden="true" ref={art} data-moving={visible && !paused}>
        <img src="/hero/horizon.webp" alt="" width="1920" height="600" loading="lazy" className="w-full" />
        <svg viewBox="0 0 1440 240" fill="none">
          <defs>
            <radialGradient id={id + "-light"}>
              <stop stopColor="white" />
              <stop offset=".18" stopColor="#84f5ff" />
              <stop offset=".46" stopColor="#24aaff" stopOpacity=".6" />
              <stop offset="1" stopColor="#007bff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={id + "-tail"}>
              <stop stopColor="#5deaff" stopOpacity="0" />
              <stop offset="1" stopColor="white" />
            </linearGradient>
          </defs>
          {routes.map(({path, duration, delay}) => (
            <g key={path}>
              <path d={path} stroke="#63baff" strokeOpacity=".44" strokeWidth="1.2" />
              <g className="footer-signal" style={{
                offsetPath: `path("${path}")`, animationDuration: duration + "s", animationDelay: delay + "s",
              }}>
                <path d="M-32 0 L0 -1.7 V1.7 Z" fill={`url(#${id}-tail)`} />
                <circle r="14" fill={`url(#${id}-light)`} />
                <circle r="2.7" fill="white" />
              </g>
            </g>
          ))}
          {hubs.map(([x, y]) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <circle r="21" fill={`url(#${id}-light)`} />
              <circle r="8" stroke="#b2edff" strokeOpacity=".65" />
              <circle r="3.2" fill="white" />
            </g>
          ))}
        </svg>
      </div>
      <button type="button" className="footer-motion" aria-label={label} title={label} onClick={() => setPaused(p => !p)}>
        <svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="currentColor">
          <path d={paused ? "M5 3v14l12-7Z" : "M5 3h3.5v14H5zM11.5 3H15v14h-3.5z"} />
        </svg>
      </button>
    </>
  );
}
