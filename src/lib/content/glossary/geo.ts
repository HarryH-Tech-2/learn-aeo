import type { GlossaryTerm } from "@/lib/glossary-types";

export const term: GlossaryTerm = {
  slug: "geo",
  term: "Generative engine optimization",
  guide: "aeo-vs-seo-vs-geo",
  question: "What is GEO (generative engine optimization)?",
  aka: ["GEO"],
  definition:
    "GEO is the practice of improving how visible your content is inside the answers that generative AI search engines write, a term introduced in a 2023 research paper.",
  explanation:
    "GEO started as an academic term. The paper \"GEO: Generative Engine Optimization\" by Aggarwal and colleagues (first posted to arXiv in November 2023, accepted to KDD 2024) argued that creators have little control over how generative engines use their content, and proposed GEO as a framework for improving and measuring visibility in those answers. The authors built a benchmark of queries, GEO-bench, and reported that their methods could boost visibility by up to 40% in generative engine responses, with results that varied by domain.\n\nSince then, the label has been picked up by agencies and tool vendors, and its meaning has loosened. Some use GEO and AEO interchangeably; others draw lines between them. There is no standard body behind any of these definitions, so treat GEO as a contested, vendor-shaped term.\n\nFor you, the useful takeaway from the paper is the framing, not the 40% figure: visibility in an AI answer is something you can measure on a fixed set of queries and test changes against. The figure comes from the authors' own benchmark, not from live tests on Google or ChatGPT.",
  sections: [
    {
      heading: "GEO vs AEO vs LLMO",
      body:
        "In practice, all three names point at the same work: getting your pages found, used and cited when an AI tool writes an answer. GEO comes from the 2023 research paper and leans toward measurement and experiments. AEO is the label most SEO platforms use, and stresses being the cited source. [LLMO](/glossary/llmo) is a vendor term that puts the emphasis on the language models behind the tools.\n\nNone of them has a standard definition, so pick the one your team or clients already use and define it once. What matters more is the method: a fixed prompt set, the platforms' own reports, and one change at a time. The [AEO vs SEO vs GEO](/blog/aeo-vs-seo-vs-geo) guide compares them side by side, and the [LLMO](/glossary/llmo) entry lists the metrics worth tracking.",
    },
    {
      heading: "What the GEO paper found",
      body:
        "The authors built GEO-bench, \"a benchmark consisting of 10000 queries from diverse domains and sources,\" and tested changes to the text of a page, such as adding quotations, statistics and citations of sources. Their headline result: \"GEO can boost visibility by up to 40% in generative engine responses.\"\n\nThree findings are worth knowing:\n\n- **Quotations, statistics and citations helped most.** In their test on Perplexity.ai, \"Quotation Addition performs best in Position-Adjusted Word Count with a 22% improvement over the baseline.\"\n- **Keyword stuffing didn't work.** They report that \"such methods offer little to no improvement.\"\n- **Smaller sites gained more.** \"Lower-ranked websites, which typically struggle for visibility, benefit significantly more from GEO.\"\n\nThe numbers come from the paper's own benchmark and metrics, mostly on an engine the authors built, so read them as direction, not as a forecast for Google or ChatGPT today.",
    },
    {
      heading: "How to apply GEO to your pages",
      body:
        "Turn the paper's findings into page edits you can test:\n\n1. **Back claims with evidence.** Add the figure, the quote or the source a reader would want, close to the claim it supports.\n2. **Answer first.** Open each section with a sentence that answers its question and names its subject, so it still makes sense when quoted alone.\n3. **Skip the keyword stuffing.** It did nothing in the paper's tests.\n4. **Measure on a fixed set of prompts** and change one thing at a time.\n\nFor before-and-after examples, see [what AEO content looks like](/blog/what-does-aeo-content-look-like). For the full process, from picking prompts to measuring citations, see [how to optimize for AEO](/blog/how-to-optimize-for-aeo).",
    },
  ],
  related: ["aeo", "llmo", "answer-engine", "ai-share-of-voice", "citation"],
  sources: [
    {
      title: "GEO: Generative Engine Optimization (Aggarwal et al.)",
      publisher: "arXiv",
      url: "https://arxiv.org/abs/2311.09735",
      accessed: "2026-10-28",
      date: "2023-11-16",
      dateKind: "published",
    },
    {
      title: "GEO: Generative Engine Optimization, full text (v3)",
      publisher: "arXiv",
      url: "https://arxiv.org/html/2311.09735v3",
      accessed: "2026-10-28",
    },
    {
      title: "Answer Engine Optimization (AEO) | Glossary",
      publisher: "Conductor",
      url: "https://www.conductor.com/academy/glossary/answer-engine-optimization/",
      accessed: "2026-10-28",
    },
    {
      title: "LLMO (Large Language Model Optimization) | Glossary",
      publisher: "Conductor",
      url: "https://www.conductor.com/academy/glossary/llmo-large-language-model-optimization/",
      accessed: "2026-10-28",
    },
  ],
};
