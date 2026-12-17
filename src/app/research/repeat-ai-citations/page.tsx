import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { researchPath, researchTitle } from "@/lib/industry-guides";
import { platforms, summarize, percentage } from "@/lib/repeat-citations";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, resourceSchema } from "@/lib/schema";

const { counts, total, empty } = summarize();
const summary = `Across 600 English-language answers, ${percentage(counts[0], total)} of the domains counted within each prompt and platform appeared in just one of five runs. Only ${percentage(counts[4], total)} appeared in all five.`;
export const metadata = pageMetadata({
  path: researchPath, title: researchTitle, type: "article",
  description: "See how often a domain reappeared across repeated prompts in 600 English AI answers. Compare three platforms and download the data and Python analysis.",
});

export default function ResearchPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-4xl px-5 mx-auto py-10 lg:pt-36 lg:pb-24 text-sand-300 text-lg leading-relaxed">
        <JsonLd data={[
          breadcrumbSchema([{ name: "Home", path: "/" }, { name: researchTitle, path: researchPath }]),
          resourceSchema({
            path: researchPath, headline: researchTitle, description: summary, datePublished: "2026-12-17",
            data: { csv: researchPath + "/data.csv", source: "https://doi.org/10.57967/hf/10584" },
          }),
        ]} />
        <article className="space-y-6">
          <p className="text-sm font-bold text-blue-700">Learn AEO research · <time dateTime="2026-12-17">December 17, 2026</time></p>
          <h1 className="font-bold text-4xl md:text-5xl text-sand-100 tracking-tight">{researchTitle}</h1>
          <p className="text-xl">{summary}</p>
          <p>We reanalyzed the English responses in Nguyen and colleagues’ public study of mental health searches. They collected the answers in June and July 2026. We asked a separate question about consistency. When a domain appeared at least once, how often did it appear across the five repetitions?</p>
          <figure className="bg-white p-5 sm:p-8 rounded-2xl border border-blue-100">
            <figcaption className="font-bold text-xl text-sand-100 mb-5">Number of runs citing each domain</figcaption>
            {counts.map((count, i) => (
              <div key={i} className="flex items-center gap-3 my-3 text-sm sm:text-base tabular-nums">
                <span className="w-12">{i + 1} of 5</span>
                <span className="flex-1 rounded bg-slate-100"><span className="block rounded h-5 bg-blue-600" style={{width: percentage(count, total)}} /></span>
                <span className="w-28 text-right">{count.toLocaleString("en-US")} · {percentage(count, total)}</span>
              </div>
            ))}
            <p className="text-sm mt-6">Base of {total.toLocaleString("en-US")} domain and prompt pairs across the three platforms. We count the same domain separately for each prompt and platform.</p>
          </figure>
          <h2 className="font-bold text-2xl text-sand-100">What changed across platforms?</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm sm:text-base text-right tabular-nums">
              <caption className="text-left pb-3">Each platform contributed 200 answers. The two percentages use that platform’s pairs as the denominator.</caption>
              <thead><tr className="bg-blue-100 text-sand-100">
                {["Platform", "Pairs", "One run", "All five", "Answers without domains"].map(h => <th key={h} className="px-2 py-3 first:text-left">{h}</th>)}
              </tr></thead>
              <tbody>{platforms.map(([key, label]) => {
                const row = summarize(key);
                return (
                  <tr key={key} className="border-b border-blue-100">
                    <th scope="row" className="text-left p-2">{label}</th>
                    <td className="p-2">{row.total}</td>
                    <td className="p-2">{percentage(row.counts[0], row.total)}</td>
                    <td className="p-2">{percentage(row.counts[4], row.total)}</td>
                    <td className="p-2">{row.empty}</td>
                  </tr>
                );
              })}</tbody>
            </table>
          </div>
          <p>ChatGPT had the most distinct pairs in this sample. Perplexity had the highest share recurring in every run. The number of links shown and the number of answers with no sources both affect this comparison. These results cannot establish which engine is more accurate or predict results for shopping or software queries.</p>
          <h2 className="font-bold text-2xl text-sand-100">How to repeat the calculation</h2>
          <ol className="space-y-3 list-decimal pl-6">
            <li>Use the consumer product response file. Keep the 20 English questions, each asked alone and with a request for sources. Group by question, wording and platform. That gives 120 groups of five runs.</li>
            <li>Count each domain once per answer, even if several links point to it. Keep all {empty} answers with no domains as empty runs. A group with no cited domain contributes no pairs.</li>
            <li>For each group, count how many of its five runs cite each domain. A domain in runs one and four contributes one pair to the “2 of 5” bar. Pool the pairs across groups. Groups with more distinct domains carry more weight.</li>
          </ol>
          <div className="flex gap-3 flex-wrap">
            <a href={`${researchPath}/data.csv`} download className="btn-primary">Download counts (CSV)</a>
            <a href="/research/repeat-citations.py" download className="btn-secondary">Download analysis (Python)</a>
          </div>
          <p className="text-sm">Data adapted from Nguyen et al., <a className="underline" href="https://doi.org/10.57967/hf/10584">Sources of Truth</a>, under <a className="underline" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. We filtered, deduplicated and grouped the <a className="underline" href="https://huggingface.co/datasets/MindBench/search-source-audit/blob/b45f889d11af2e9d8a3db7d3ba9fe48a879b74f1/product_sources_responses.csv">original response file</a>. In the CSV, “naked” means the question alone and “sourced” adds a request for sources.</p>
          <h2 className="font-bold text-2xl text-sand-100">What to do with a single citation</h2>
          <p>Save the question, platform and date. Repeat the question under the same conditions and record each source, including runs with no links. Compare the count over time with the <Link className="underline text-blue-700" href="/tools/share-of-voice-tracker">Share of Voice Tracker</Link> or follow <Link className="underline text-blue-700" href="/lessons/measuring-ai-visibility">lesson 7 on measuring AI visibility</Link>.</p>
        </article>
      </main>
      <Footer />
    </>
  );
}
