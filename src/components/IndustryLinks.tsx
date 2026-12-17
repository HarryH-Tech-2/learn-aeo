import Link from "next/link";
import { guideImage, guides, researchPath, researchTitle } from "@/lib/industry-guides";
import { summarize } from "@/lib/repeat-citations";

export default function IndustryLinks() {
  const { counts, total } = summarize();
  return (
    <section className="home-width py-14" aria-labelledby="industry-guides">
      <h2 id="industry-guides" className="scroll-mt-28 text-3xl sm:text-4xl tracking-tight font-bold text-sand-100">AEO guides by industry</h2>
      <p className="mt-3 mb-7 text-sand-400 text-lg">Choose a guide for a worked example, a checklist and questions to test on your own site.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {guides.map(g => (
          <Link key={g.slug} href={`/${g.slug}`} className="resource-card overflow-hidden rounded-2xl border border-blue-100 bg-white">
            <img src={guideImage(g.slug, true)} width="600" height="315" alt="" loading="lazy" className="w-full" />
            <div className="p-5">
              <h3 className="flex items-center justify-between gap-3 text-xl font-bold tracking-tight text-sand-100">
                AEO for {g.audience}<span aria-hidden="true" className="text-blue-700">→</span>
              </h3>
              <p className="mt-2 text-sand-400 leading-relaxed">{g.teaser}</p>
            </div>
          </Link>
        ))}
        <Link href={researchPath} className="resource-card rounded-2xl bg-[#0d2043] text-white hover:bg-[#183877] flex flex-col justify-between">
          <div className="p-6">
            <h3 className="text-2xl font-bold tracking-tight">{researchTitle} <span aria-hidden="true">→</span></h3>
            <p className="text-sm text-blue-200 font-semibold mt-3">Research · 600 answers</p>
          </div>
          <div className="px-6 pb-6">
            <p className="text-sm text-blue-100">Share of domain and prompt pairs by number of runs cited</p>
            <div className="flex items-end gap-3 h-24 mt-3" aria-hidden="true">
              {counts.map((n, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end items-center h-full gap-1 text-xs">
                  {(100 * n / total).toFixed(1)}%
                  <span className="w-full rounded-t bg-blue-400" style={{ height: `${58 * n / Math.max(...counts)}%` }} />
                  {i + 1}
                </div>
              ))}
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
