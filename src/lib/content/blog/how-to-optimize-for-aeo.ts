import type { BlogPost } from "@/lib/blog-posts";

// Every claim below traces to a source in the list, reused from the lessons (checked 2026-11-06).
// The Google AI guide quotes were rechecked on 2026-12-10.
const ACCESSED = "2026-11-06";

export const post: BlogPost = {
  slug: "how-to-optimize-for-aeo",
  title: "How to optimize for AEO: a step-by-step process",
  metaTitle: "How to optimize for AEO: a 7-step process",
  excerpt:
    "A hands-on process for optimizing a website for AI answers in Google, ChatGPT, Perplexity, Copilot and Claude, from choosing the questions to measuring what changed.",
  quickAnswer:
    "To optimize for AEO, pick a fixed set of questions your buyers ask, record which pages each AI engine cites for them today, and remove anything that stops the engines reaching or showing your pages. Then rewrite your key passages so the answer comes first, keep structured data matched to the visible page, earn accurate mentions on other sites, and rerun the same questions to see what changed.",
  date: "December 10, 2026",
  publishedAt: "2026-12-10",
  category: "Guides",
  image: "/blog/how-to-optimize-for-aeo.webp",
  imageAlt: "Cyan line work on dark navy: a numbered path of steps rising to a highlighted answer card",
  relatedSlugs: ["what-is-aeo", "get-cited-in-google-ai-overviews", "how-chatgpt-chooses-sources"],
  faqs: [
    {
      question: "How long does AEO take to work?",
      answer:
        "Nobody can promise a timeline. Some fixes, such as unblocking a search crawler in robots.txt, are picked up quickly: OpenAI says robots.txt changes can take about 24 hours to show in its search results. Content and authority work takes longer and is harder to attribute, so rerun the same prompt set monthly and wait for a change to hold across several dates before you call it a result.",
    },
    {
      question: "Do I need an llms.txt file to optimize for AEO?",
      answer:
        "No. Google says you don't need new machine readable files or AI text files to appear in AI Overviews or AI Mode, and llms.txt is a proposal, not a standard. Write one if it's cheap and your site has docs or help pages an agent might use, but don't expect it to change whether you are crawled or cited.",
    },
    {
      question: "Which tools do I need for AEO?",
      answer:
        "The first-party reports are free: Google Search Console, Bing Webmaster Tools' AI Performance report and Google Analytics' AI Assistant channel. Add a spreadsheet or a share of voice tracker for your prompt set, and a robots.txt checker for crawler access. If you pay for an AI visibility tool, ask it to show its prompts, dates and formulas.",
    },
    {
      question: "Is AEO different from doing SEO well?",
      answer:
        "Mostly it is SEO done with a different goal: being the cited source in an answer, not just a ranked link. Google says there are no special optimizations needed for its AI features beyond being indexed and snippet-eligible. The new parts are the AI search crawlers, the habit of writing self-contained answers, and measuring citations.",
    },
  ],
  content: `## What does optimizing for AEO involve?

Optimizing for [AEO](/glossary/aeo) means making your pages easy for answer engines to reach, understand and cite. Those engines are Google's AI Overviews and AI Mode, ChatGPT search, Perplexity, Microsoft Copilot and Claude with web search. Our post on [what AEO is](/blog/what-is-aeo) covers the idea. This one is the working process: seven steps, in order, with the free tools that help at each one.

The order matters. Measuring first tells you where you stand. Fixing access next means the content work can actually show up. Changing one thing at a time at the end means you can tell what worked.

## Step 1: Pick the questions you want to be the answer to

You can't optimize for "AI visibility" in general, only for particular questions. So start by writing down a fixed prompt set: 20 to 50 questions your buyers really ask.

Good places to find them:

- **Google Search Console.** The Performance report shows the queries that already bring up your site. Longer, question-shaped queries are the best candidates.
- **Bing Webmaster Tools.** Its [AI Performance report](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) lists grounding queries, "the key phrases the AI used when retrieving content that was referenced in AI-generated answers."
- **Sales and support.** Questions from sales calls, support tickets and reviews, in the customer's own words.

Write each prompt down exactly and give it an ID. Keep the file under a version number, and when you add or reword a prompt, note the date and why. A changing prompt set makes every later comparison meaningless.

## Step 2: Record a baseline before you change anything

Run every prompt in each engine you care about and log what comes back. For each answer, record:

- The date, the engine and the mode (AI Overviews and AI Mode are separate).
- Whether your brand is named.
- Which URLs are cited, and whether any are yours. In ChatGPT, "Select Sources, when available, to view cited sources and other relevant links."
- Anything the answer gets wrong about you, such as an old price.

[Run each prompt more than once](/research/repeat-ai-citations). Answers vary: [Microsoft's documentation](https://learn.microsoft.com/en-us/azure/foundry-classic/openai/how-to/reproducible-output) for the OpenAI models it hosts says that "if you ask an Azure OpenAI Chat Completion model the same question multiple times you're likely to get a different response." A single screenshot is an anecdote, not a baseline.

From the log you get three numbers: mention rate, [citation](/glossary/citation) rate and [AI share of voice](/glossary/ai-share-of-voice). A spreadsheet works. So does our free [Share of Voice Tracker](/tools/share-of-voice-tracker): paste in the answers and it counts mentions and citations for each brand and saves each run so you can compare later.

Note which pages win when you don't. Those competing pages show you what the engine found useful for that question.

## Step 3: Make sure the engines can reach and show your pages

Some problems switch a platform off entirely, and no amount of content work fixes them. Check these before anything else.

**Google.** Google says "There are no additional requirements to appear in AI Overviews or AI Mode, nor other special optimizations necessary." The bar is that a page is "indexed and eligible to be shown in Google Search with a snippet." So check indexing in Search Console, and look for stray \`noindex\` or \`nosnippet\` tags on pages you want cited. Google's AI guide also says "a site must be included in Search generative AI features in Search Console to be eligible", so check that setting too.

**AI search crawlers.** Each AI company runs its own bots, and your [robots.txt](/glossary/robots-txt) treats each one separately:

- [OAI-SearchBot](/glossary/oai-searchbot): OpenAI says "Sites that are opted out of OAI-SearchBot will not be shown in ChatGPT search answers."
- [PerplexityBot](/glossary/perplexitybot): Perplexity says it surfaces and links sites in its results, and "It is not used to crawl content for AI foundation models."
- Claude-SearchBot: Anthropic says it analyzes content "to enhance the relevance and accuracy of search responses."

**Training crawlers are a separate choice.** [GPTBot](/glossary/gptbot) is OpenAI's training crawler: "Disallowing GPTBot indicates a site's content should not be used in training generative AI foundation models." [Google-Extended](/glossary/google-extended) controls Gemini training and grounding, and Google says it "does not impact a site's inclusion in Google Search nor is it used as a ranking signal in Google Search." You can block training and still allow search. The mistake to avoid is a single group that blocks both.

Check robots.txt with the [AI crawler checker](/tools/ai-crawler-checker). Then check what really happens: a CDN or firewall rule can block a bot that robots.txt allows. The [AI bot log analyzer](/tools/ai-bot-log-analyzer) reads a server access log in your browser and shows which AI bots visit, what they fetch and the errors they hit. The lesson on [making your site reachable by AI](/lessons/make-your-site-reachable-by-ai) walks through each crawler and rule.

## Step 4: Rewrite your key passages answer-first

This is the core of AEO content creation. Answer engines quote passages, so the passage that answers the question has to work on its own.

For each page that matters to your prompt set:

1. **Put the answer in the first sentence or two** under the heading that asks the question. Then explain.
2. **Name the subject in the answer.** Microsoft's guidance for Copilot and Bing recommends "Sentences that make sense even when pulled out of context." "It costs $40 a month" fails that test; "The Pro plan costs $40 a month" passes.
3. **Use headings that say what the section answers**, and lists or tables for steps and comparisons.
4. **Keep answers visible.** Microsoft's advice: "Don't hide important answers in tabs or expandable menus."
5. **Add what only you know**: your prices, test results, specs and first-hand experience.

You don't need to cut the page into fragments. Google says: "There's no requirement to break your content into tiny pieces for AI to better understand it." Write whole pages for readers, with clear answers inside them.

Start with your three or four most important pages, not the whole site. Run each through the [citability checker](/tools/citability-checker), which reports how clearly the page answers questions and backs its claims, with specific fixes. The lesson on [writing citable content](/lessons/writing-citable-content) goes deeper, with before-and-after examples.

## Step 5: Keep structured data honest

[Structured data](/glossary/structured-data) is useful but not a shortcut. Google's AI guide says "Structured data isn't required for generative AI search, and there's no special schema.org markup you need to add." Microsoft puts more weight on it: "Schema can label your content as a product, review, FAQ, or event, turning plain text into structured data that machines can interpret with confidence."

Either way, one rule holds. Google's guidelines say: "Don't mark up content that is not visible to readers of the page." If your Product markup says $40 and the page says $45, fix one of them.

A sensible minimum is Organization markup on your home page and Article or Product markup on the pages that carry them. The [schema generator](/tools/schema-generator) builds Organization, Article and Product JSON-LD, with hints that catch common mistakes.

## Step 6: Earn accurate mentions on other sites

AI answers don't only quote you. Google says its generative AI features "can show what's being said about products and services across the web, including in blogs, videos, and forum discussions." Microsoft describes answers "often drawing from multiple sources to create a single, coherent response."

So the review site, the comparison list and the forum thread that turned up in your baseline are part of your AEO work. The [brand mentions](/glossary/brand-mention) worth earning come from giving people something real to cite: original data, an expert who will say something specific, or a product detail that settles a common question. Keep your own profiles consistent, ask customers for honest reviews, and disclose any paid relationship. The lesson on [authority beyond your site](/lessons/authority-beyond-your-site) covers each channel and its rules.

## Step 7: Measure, then change one thing at a time

Rerun the same prompt set on a set day each month, in the same engines and the same way, and compare it with your baseline. On the same day, pull the first-party reports:

- **Google Search Console.** The Generative AI performance report "shows data about how your site performs in generative AI features on Google Search". Google also counts that traffic inside the normal Performance report, under the Web search type.
- **Bing Webmaster Tools.** The AI Performance report shows citations across "Microsoft Copilot, AI-generated summaries in Bing, and select partner integrations", the pages cited and the grounding queries.
- **Google Analytics.** The default AI Assistant channel covers visits "from sources like ChatGPT, Gemini, Deepseek, Copilot, or Grok." Google says it excludes AI Overviews and AI Mode, which count as Organic Search.

Change one thing at a time where you can, and write down what shipped and when. If you rewrite ten pages, add markup and launch a review drive in the same month, you won't know which one moved the number. And wait for a change to hold across several dates before you report it. Google's guide to traffic drops warns that "some changes can take effect in a few days, while others could take several months." The lesson on [measuring AI visibility](/lessons/measuring-ai-visibility) sets up the full reporting routine.

## What can you skip?

Some popular tactics don't belong on the list. Google says "You don't need to create new machine readable files, AI text files, or markup to appear in these features." An [llms.txt](/glossary/llms-txt) file is a proposal, and the Google, OpenAI and Anthropic pages we checked on October 28, 2026 don't document reading other sites' files (see [llms.txt explained](/blog/llms-txt-explained)). If you want one anyway for docs or help pages, the [llms.txt generator](/tools/llms-txt-generator) builds it in a few minutes. Just do it after the steps above, not instead of them.

Be wary, too, of anyone who promises citations. No one controls what an AI engine writes. What you control is whether the engines can reach your pages, whether those pages answer clearly, what others say about you, and whether you measure it honestly.

To try the process on one URL, use the [AEO audit checklist and worked example](/blog/aeo-audit-checklist). For exercises and a full audit of your own site, follow the [Learn AEO course](/course).`,
  sources: [
    {
      title: "AI features and your website",
      publisher: "Google Search Central",
      url: "https://developers.google.com/search/docs/appearance/ai-features",
      date: "2025-12-10",
      dateKind: "updated",
      accessed: ACCESSED,
    },
    {
      title: "Optimizing your website for generative AI features on Google Search",
      publisher: "Google Search Central",
      url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide",
      date: "2026-07-10",
      dateKind: "updated",
      accessed: ACCESSED,
    },
    {
      title: "Overview of OpenAI Crawlers",
      publisher: "OpenAI",
      url: "https://developers.openai.com/api/docs/bots",
      accessed: ACCESSED,
    },
    {
      title: "Perplexity Crawlers",
      publisher: "Perplexity",
      url: "https://docs.perplexity.ai/docs/resources/perplexity-crawlers",
      accessed: ACCESSED,
    },
    {
      title: "Does Anthropic crawl data from the web, and how can site owners block the crawler?",
      publisher: "Claude Help Center",
      url: "https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler",
      date: "2026-11-05",
      dateKind: "updated",
      accessed: ACCESSED,
    },
    {
      title: "Google's common crawlers",
      publisher: "Google Crawling Infrastructure",
      url: "https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers",
      date: "2026-10-30",
      dateKind: "updated",
      accessed: ACCESSED,
    },
    {
      title: "Optimizing Your Content for Inclusion in AI Search Answers",
      publisher: "Microsoft Advertising Blog (Microsoft Bing)",
      url: "https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers",
      date: "2025-10-08",
      dateKind: "published",
      accessed: ACCESSED,
    },
    {
      title: "General structured data guidelines",
      publisher: "Google Search Central",
      url: "https://developers.google.com/search/docs/appearance/structured-data/sd-policies",
      date: "2026-07-10",
      dateKind: "updated",
      accessed: ACCESSED,
    },
    {
      title: "Searching the web with ChatGPT",
      publisher: "OpenAI Help Center",
      url: "https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt",
      accessed: ACCESSED,
    },
    {
      title: "How to generate reproducible output with Azure OpenAI in Microsoft Foundry Models (classic)",
      publisher: "Microsoft Learn",
      url: "https://learn.microsoft.com/en-us/azure/foundry-classic/openai/how-to/reproducible-output",
      accessed: ACCESSED,
    },
    {
      title: "Generative AI performance report (Search)",
      publisher: "Search Console Help",
      url: "https://support.google.com/webmasters/answer/16984139",
      accessed: ACCESSED,
    },
    {
      title: "Introducing AI Performance in Bing Webmaster Tools Public Preview",
      publisher: "Bing Webmaster Blog",
      url: "https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/",
      date: "2026-02-10",
      dateKind: "published",
      accessed: ACCESSED,
    },
    {
      title: "Default channel group",
      publisher: "Google Analytics Help",
      url: "https://support.google.com/analytics/answer/9756891",
      accessed: ACCESSED,
    },
    {
      title: "Debug Google Search traffic drops",
      publisher: "Google Search Central",
      url: "https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops",
      date: "2025-12-10",
      dateKind: "updated",
      accessed: ACCESSED,
    },
    {
      title: "The /llms.txt file, v2",
      publisher: "llmstxt.org (Jeremy Howard)",
      url: "https://llmstxt.org/",
      date: "2026-08-10",
      dateKind: "updated",
      accessed: "2026-10-28",
    },
  ],
};
