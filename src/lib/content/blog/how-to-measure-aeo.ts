import type { BlogPost } from "@/lib/blog-posts";

export const post: BlogPost = {
  slug: "how-to-measure-aeo",
  title: "How to measure AEO with a simple AI visibility tracker",
  metaTitle: "How to measure AEO with a free AI visibility tracker",
  excerpt: "Score six sample answers, calculate mention rate, citation rate and share of voice, then compare your own results with Search Console and Bing.",
  metaDescription: "Learn how to measure AEO with a free spreadsheet, six worked examples and formulas for brand mentions, AI citations, share of voice and answer accuracy.",
  quickAnswer: "Measure AEO by asking a fixed set of customer questions and recording how often AI answers mention your brand, cite your website and give correct information. Repeat the test under similar conditions, then compare your results with clicks and impressions in Google Search Console and citations in Bing Webmaster Tools.",
  imageAlt: "Three rows of six dots show which answers mention the brand, cite its site and give the correct information.",
  relatedSlugs: ["aeo-audit-checklist","how-to-learn-aeo","ai-mode-click-study"],
  faqs: [
    {
      question: "What is the best metric for AEO?",
      answer: "Choose a metric that matches the task. Track mention rate for discovery, citation rate for links to your site and answer accuracy when people rely on a specific fact. Track inquiries or purchases separately if your goal is revenue.",
    },
    {
      question: "Can I measure AI visibility without paid software?",
      answer: "Yes. Save responses to a fixed set of questions, check the sources and record a one or zero for each outcome in a spreadsheet. The result describes the answers you tested. It cannot tell you how often every user saw your brand.",
    },
    {
      question: "Does Google Search Console track ChatGPT citations?",
      answer: "No. Google’s generative AI performance report for Search covers AI Overviews and AI Mode. For ChatGPT, inspect the sources in its answers and use referral data to investigate visits to your own site.",
    },
    {
      question: "How often should I check AI visibility?",
      answer: "For a small pilot, try the same questions once a week for four weeks. Log product or page changes along the way. Repeat unusual results before treating a shift as a trend.",
    },
  ],
  date: "December 17, 2026",
  publishedAt: "2026-12-17",
  category: "Guides",
  image: "/blog/how-to-measure-aeo.webp",
  content: `## What counts as a result in answer engine optimization?

Start by recording three things about each AI answer. Did it name your brand? Did it link to your website as a source? Did it get the important fact right? Count each outcome separately, then divide by the number of answers you tested.

Imagine a cycle hire company called Reed Bikes. A search assistant recommends it to a family, links to a travel guide and directs them to a branch that has no child trailers. That answer earns a brand mention, gives the company no citation and sends a potential customer to the wrong shop. A report that counted only mentions would call it a success.

[Download the free AI visibility tracker (CSV)](/worksheets/ai-visibility-tracker.csv). It includes six fictional answers so you can check your calculations before replacing the rows with your own observations. You can also paste real answers into the [free share of voice tracker](/tools/share-of-voice-tracker) to compare brands.

## Which prompts should a beginner track?

Pick a decision a customer needs to make. For Reed Bikes, the decision is where to collect a trailer on Sunday. The company offers trailers at Riverside only. Station hires bikes but has no trailers. These facts come from the fictional policy in our [one-page AEO audit](/blog/aeo-audit-checklist).

Try three versions of the question, each with a different purpose.

| Purpose | Prompt |
| --- | --- |
| Discovery | Which bike hire shops offer child trailers near the station on Sundays? |
| Comparison | Which local bike hire shops let me pick up a trailer at Riverside instead of Station? |
| Verification | Can I collect a Reed Bikes child trailer at Station on Sunday? |

Add your town to the first two prompts when you try this with a real business. Save the exact wording. A question that supplies the brand name gives the service a reason to repeat it. Keep those verification runs separate when reporting how often people might discover the brand unprompted.

Use fresh conversations and record the service, date, language, location and whether search was active. Capture the response and the linked pages before you ask a follow-up. [OpenAI’s guide to web search](https://help.openai.com/en/articles/9237897-chatgpt-search) explains how to open a citation in ChatGPT. Read the source to check whether it actually backs the claim.

## How do you score an AI answer?

In this exercise, a mention means the answer text names Reed Bikes. A citation means a source link points to the company’s own domain. A correct answer makes the pickup rule clear and accurate. Count each outcome at most once per answer, even if several links point to the same site.

Here are two runs per question. A dash means the answer gave too little information to judge the pickup rule. All six runs returned an answer.

| Run | What the answer said or linked | Named | Cited | Correct |
| --- | --- | --- | --- | --- |
| Discovery 1 | Reed Bikes at Riverside only, with its hire page | 1 | 1 | 1 |
| Discovery 2 | Reed Bikes at Riverside only, with a directory | 1 | 0 | 1 |
| Comparison 1 | Reed Bikes at Station, with a travel guide | 1 | 0 | 0 |
| Comparison 2 | Riverside only, with the hire page but no brand in the text | 0 | 1 | 1 |
| Verification 1 | “No, collect at Riverside only”, without a link | 0 | 0 | 1 |
| Verification 2 | “Check with the shop”, without a link | 0 | 0 | — |

Decide what counts before collecting the next batch. If the service returns an answer without links, keep it in the denominator. If the service times out, record the failed attempt separately and retry it. A timeout gives you no answer to score.

## How do you calculate mention rate, citation rate and accuracy?

**Mention rate** is the number of answers naming the brand divided by all answers. Reed Bikes gets three mentions in six answers, or **50%**. For the four prompts that leave the brand out of the question, the result is three in four, or **75%**. Label that second number as the unbranded result.

**Citation rate** is the number of answers linking to the company’s domain divided by all answers. Two of six answers cite Reed Bikes, or **33.3%**. Only the first answer both names and cites the company. Open that link and check which page earned the citation.

**Accuracy among answers that made a claim** is four correct answers divided by five answers you could judge, or **80%**. The sixth answer avoided the question. If the shop cares about how often the customer actually received a correct instruction, use all six as the denominator. That gives four out of six, or **66.7%**.

In the worksheet, average columns G and H for mention and citation rates. Average column I for accuracy among scored claims. The blank cell is deliberately empty so a spreadsheet average ignores it. Format results as percentages and keep the raw counts nearby.

## How is AI share of voice different?

[AI share of voice](/glossary/ai-share-of-voice) compares a brand with a defined set of competitors. Count each tracked brand once per answer. An answer that names three shops contributes three mentions to the total.

Across the four unbranded answers in the worksheet, Reed Bikes appears three times, Quay Cycles twice and Hill Hire once. Reed Bikes has **3 ÷ (3 + 2 + 1) = 50%** of tracked mentions. Its unbranded mention rate was 75%. Both figures are right because they answer different questions.

Keep the competitor list fixed. Adding a fourth shop next month changes the denominator. If you want to add one, go back to the saved answers and score it for both periods.

## Why repeat the same questions?

In [Learn AEO’s analysis of 600 AI answers](/research/repeat-ai-citations), we counted 3,666 combinations of a cited domain, a prompt and a platform. Of those, 2,266 appeared in just one of five runs. Only 198 appeared in every run. The study used English-language mental health queries, so the fractions describe that sample. A bike shop needs its own baseline.

With six answers, a single extra citation changes the rate by about 16.7 percentage points. Use the small set to learn how to score consistently. Before reporting progress, repeat the same questions and expand the sample to cover more customer decisions.

## How do you compare your test with Search Console and Bing?

Use the platform reports to check whether anything similar is happening outside your experiment.

- **Google Search Console.** In the [generative AI performance report for Search](https://support.google.com/webmasters/answer/16984139?hl=en), compare clicks and impressions for the hire page across two equal periods. The report covers AI Overviews and AI Mode. Google says the report may be unavailable when a property has too few impressions. Record that as unavailable.
- **Bing Webmaster Tools.** [AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) reports citations across supported Microsoft experiences and shows a sample of phrases used to retrieve content. Look for the hire page and related phrases. A citation count alone tells you neither the wording of the answer nor how many customers booked.

Keep each service on its own line in your report. A Google impression, a Bing citation and a mention in a test conversation count different events. Adding them together produces a number you cannot interpret.

## What should you do with the results?

For Reed Bikes, the most useful observation is the travel guide that sent a family to Station. Check its listing, request a correction if needed and save the date. Repeat the comparison prompt alongside the others. Watch whether the branch becomes accurate even if the mention rate stays flat.

Finish each review with one finding, one action and the question you will retest. For a longer exercise, take the same worksheet into the [lesson on measuring AI visibility](/lessons/measuring-ai-visibility).`,
  sources: [
    {
      title: "Searching the web with ChatGPT",
      publisher: "OpenAI Help Center",
      url: "https://help.openai.com/en/articles/9237897-chatgpt-search",
      accessed: "2026-12-17",
    },
    {
      title: "Generative AI performance report (Search)",
      publisher: "Google Search Console Help",
      url: "https://support.google.com/webmasters/answer/16984139?hl=en",
      accessed: "2026-12-17",
    },
    {
      title: "Introducing AI Performance in Bing Webmaster Tools Public Preview",
      publisher: "Microsoft Bing",
      url: "https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/",
      accessed: "2026-12-17",
    },
  ],
};
