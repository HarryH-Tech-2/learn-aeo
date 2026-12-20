import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import ToolsSection from "@/components/ToolsSection";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";
import { TOOLS, toolPath } from "@/lib/tools";
import { FIRST_LESSON_PATH } from "@/lib/lesson-catalog";

export const metadata: Metadata = pageMetadata({
  title: "Free AEO tools",
  description:
    "Run a free AEO website audit, check crawler access, review passages, generate JSON-LD and track AI visibility. No account needed.",
  path: "/tools",
});

export default function ToolsPage() {
  const live = TOOLS.filter((t) => t.status === "live");
  return (
    <main className="grain-overlay">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Tools", path: "/tools" },
          ]),
          itemListSchema("Free AEO tools", live.map((t) => ({ name: t.name, path: toolPath(t.slug) }))),
        ]}
      />
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 lg:pt-28 pb-20">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 mb-8 font-body text-sm text-sand-500">
          <Link href="/" className="hover:text-gold-400 transition-colors">Home</Link>
          <span aria-hidden="true">/</span>
          <span className="text-sand-400">Tools</span>
        </nav>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-sand-100 mb-4">Free AEO tools</h1>
        <p className="text-lg text-sand-300 leading-relaxed max-w-3xl mb-9">
          Practice on your own site as you work through the course. Start with a page audit or pick a tool for your current lesson. No sign-in needed.
        </p>
        <ToolsSection />
        <p className="mt-10 text-sand-400">
          New to AEO?{" "}
          <Link href={FIRST_LESSON_PATH} className="text-cyan-400 underline underline-offset-2">Start lesson 1 free</Link>.
        </p>
      </div>
      <Footer />
    </main>
  );
}
