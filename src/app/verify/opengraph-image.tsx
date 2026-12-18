import { ImageResponse } from "next/og";
import { OG_SIZE, ogCard } from "@/lib/og-image";

// Keep names and codes out of third-party image caches.
export const size = OG_SIZE;
export const alt = "Learn AEO certificate of completion in Answer Engine Optimization";
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(ogCard({
    eyebrow: "Certificate of completion",
    title: "Answer Engine Optimization",
    footer: "View credential",
  }), size);
}
