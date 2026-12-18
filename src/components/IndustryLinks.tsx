import Link from "next/link";
import { guideImage, guides, researchPath } from "@/lib/industry-guides";
import { percentage, summarize } from "@/lib/repeat-citations";

const cardStyle = "resource-card overflow-hidden rounded-2xl border border-blue-100 bg-white";

export default function IndustryLinks() {
  const { counts, total } = summarize();
  return (
    <section className="home-width py-14" aria-labelledby="industry-guides">
      <h2 id="industry-guides" className="scroll-mt-28 text-3xl sm:text-4xl tracking-tight font-bold text-sand-100">AEO guides by industry</h2>
      <p className="mt-3 mb-7 text-sand-400 text-lg">Choose a guide for a worked example, a checklist and questions to test on your own site.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {guides.map(g => (
          <Link key={g.slug} href={`/${g.slug}`} className={cardStyle}>
            <img src={guideImage(g.slug, true)} width="600" height="315" alt="" loading="lazy" className="w-full" />
            <div className="p-5">
              <h3 className="flex items-center justify-between gap-3 text-xl font-bold tracking-tight text-sand-100">
                AEO for {g.audience}<span aria-hidden="true" className="text-blue-700">→</span>
              </h3>
              <p className="mt-2 text-sand-400 leading-relaxed">{g.teaser}</p>
            </div>
          </Link>
        ))}
        <Link href={researchPath} className={cardStyle}>
          <div className="aspect-[600/315] bg-gradient-to-br from-indigo-100 to-sky-100 px-[8%] py-[4%] flex flex-col text-blue-950" aria-hidden="true">
            <p className="text-center text-sm font-semibold">Runs citing the same domain</p>
            <div className="flex flex-1 gap-[5%] mt-2">
              {counts.map((n, i) => (
                <div key={i} className="flex-1 flex flex-col items-center justify-end gap-1 text-xs font-semibold">
                  {percentage(n, total)}
                  <span className="w-full rounded-t-md bg-gradient-to-t from-blue-700 to-blue-500" style={{ height: `${58 * n / Math.max(...counts)}%` }} />
                  {i + 1}
                </div>
              ))}
            </div>
          </div>
          <div className="p-5">
            <h3 className="flex items-center justify-between gap-3 text-xl font-bold tracking-tight text-sand-100">
              How often do citations repeat?<span aria-hidden="true" className="text-blue-700">→</span>
            </h3>
            <p className="mt-2 text-sand-400 leading-relaxed">See how often the same sources appeared across 600 AI answers.</p>
          </div>
        </Link>
      </div>
    </section>
  );
}
