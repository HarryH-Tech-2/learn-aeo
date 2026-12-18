"use client";

import { useLayoutEffect, useRef } from "react";
import { CERTIFICATE as art, fitName } from "@/lib/certificate";

/** Scalable preview layer for the dashboard and public sample. */
export default function CertificateDetails({ name, sample = false }: { name: string; sample?: boolean }) {
  const label = useRef<SVGTextElement>(null);
  useLayoutEffect(() => {
    const text = label.current!;
    text.style.fontSize = `${art.nameSize}px`;
    text.style.fontSize = `${fitName(text.getComputedTextLength())}px`;
  }, [name]);

  return (
    <svg className="pointer-events-none absolute inset-0 w-full h-full" aria-hidden="true"
      viewBox={`0 0 ${art.width} ${art.height}`} textAnchor="middle">
      <text ref={label} x={art.nameX} y={art.nameY} fontSize={art.nameSize} fontFamily={art.nameFont} fill={art.nameColor}>
        {name}
      </text>
      <g fontSize={art.metaSize} fontFamily={art.metaFont} fill={art.metaColor}>
        <text x={art.dateX} y={art.metaY}>{sample ? "October 28, 2026" : "Issue date"}</text>
        <text x={art.urlX} y={art.metaY}>{sample ? "learnaeo.com/verify/SAMPLE" : "Personal verification link"}</text>
      </g>
    </svg>
  );
}
