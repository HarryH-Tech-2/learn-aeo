import type { BlogPost } from "@/lib/blog-posts";
import type { Source } from "@/lib/lesson-types";

// Every claim about an engine, a style guide or a study traces to a source below.
// The source objects are the ones Lesson 3 (src/lib/content/lesson-3.ts) checked
// on 2026-11-06. Tasklane is a made-up project management app: its features,
// plans, prices and survey figures are invented for the examples.

const ACCESSED = "2026-11-06";

const GOOGLE_AI_OPTIMIZATION: Source = {
  title: "Optimizing your website for generative AI features on Google Search",
  publisher: "Google Search Central",
  url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide",
  date: "2026-07-10",
  dateKind: "updated",
  accessed: ACCESSED,
};

const GOOGLE_AI_FEATURES: Source = {
  title: "AI features and your website",
  publisher: "Google Search Central",
  url: "https://developers.google.com/search/docs/appearance/ai-features",
  date: "2025-12-10",
  dateKind: "updated",
  accessed: ACCESSED,
};

const GOOGLE_RANKING_SYSTEMS: Source = {
  title: "A guide to Google Search ranking systems",
  publisher: "Google Search Central",
  url: "https://developers.google.com/search/docs/appearance/ranking-systems-guide",
  date: "2025-12-10",
  dateKind: "updated",
  accessed: ACCESSED,
};

const GOOGLE_HELPFUL: Source = {
  title: "Creating helpful, reliable, people-first content",
  publisher: "Google Search Central",
  url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
  date: "2026-10-05",
  dateKind: "updated",
  accessed: ACCESSED,
};

const GOOGLE_DOC_UPDATES: Source = {
  title: "Latest Google Search documentation updates",
  publisher: "Google Search Central",
  url: "https://developers.google.com/search/updates",
  date: "2026-10-26",
  dateKind: "updated",
  accessed: ACCESSED,
};

const BING_AI_ANSWERS: Source = {
  title: "Optimizing Your Content for Inclusion in AI Search Answers",
  publisher: "Microsoft Advertising Blog (Microsoft Bing)",
  url: "https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers",
  date: "2025-10-08",
  dateKind: "published",
  accessed: ACCESSED,
};

const BING_AI_PERFORMANCE: Source = {
  title: "Introducing AI Performance in Bing Webmaster Tools Public Preview",
  publisher: "Bing Webmaster Blog",
  url: "https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/",
  date: "2026-02-10",
  dateKind: "published",
  accessed: ACCESSED,
};

const NNG_INVERTED_PYRAMID: Source = {
  title: "Inverted Pyramid: Writing for Comprehension",
  publisher: "Nielsen Norman Group",
  url: "https://www.nngroup.com/articles/inverted-pyramid/",
  date: "2018-02-11",
  dateKind: "published",
  accessed: ACCESSED,
};

const MDN_OL: Source = {
  title: "<ol>: The Ordered List element",
  publisher: "MDN Web Docs",
  url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ol",
  date: "2026-10-06",
  dateKind: "updated",
  accessed: ACCESSED,
};

const GEO_PAPER: Source = {
  title: "GEO: Generative Engine Optimization (Aggarwal et al., KDD 2024), full text (v3)",
  publisher: "arXiv",
  url: "https://arxiv.org/html/2311.09735v3",
  date: "2024-06-28",
  dateKind: "published",
  accessed: ACCESSED,
};

export const post: BlogPost = {
  slug: "what-does-aeo-content-look-like",
  title: "What does AEO content look like? Examples and patterns",
  excerpt:
    "Before-and-after examples of content written to be quoted by AI answer engines: answer-first openings, self-contained passages, sourced claims, definitions, tables and FAQs.",
  quickAnswer:
    "AEO content answers the question in its first sentence or two, names its subject in every passage so any piece can be quoted on its own, backs claims with specific figures and sources, and uses headings, lists and tables that keep their meaning when lifted out. It is clear reference writing that answer engines can quote, not a special format.",
  date: "December 10, 2026",
  publishedAt: "2026-12-10",
  category: "Guides",
  image: "/blog/what-does-aeo-content-look-like.webp",
  imageAlt: "Cyan line work on dark navy: a block of text with one highlighted passage lifted out above it",
  relatedSlugs: ["what-is-aeo", "get-cited-in-google-ai-overviews", "how-chatgpt-chooses-sources"],
  faqs: [
    {
      question: "What is AEO content creation?",
      answer:
        "It is writing and editing pages so answer engines can find, quote and cite them. In practice that means answer-first openings, self-contained passages, specific facts with sources, and clear headings, lists and tables. Google says optimizing for its generative AI search is still SEO, so the same page should also serve readers who arrive from classic search.",
    },
    {
      question: "Is AEO content different from SEO content?",
      answer:
        "Mostly it is the same good content with more attention to individual passages. Google says you don't need to write in a specific way just for generative AI search. The difference is emphasis: every section should answer its own question and still make sense if an engine quotes it without the rest of the page.",
    },
    {
      question: "Should AEO content be short?",
      answer:
        "Not necessarily. Google says there's no ideal page length and no requirement to break content into tiny pieces. Microsoft favors concise one- to two-sentence answers, and you can put one at the top of each section of a long page.",
    },
    {
      question: "Do FAQ sections still help?",
      answer:
        "They can, when they answer real questions with the answer first. Bing's AI Performance guidance names FAQ sections, along with clear headings and tables, as things that help AI systems reference content accurately. Google stopped showing the FAQ rich result from May 7, 2026, so don't add one for that reason.",
    },
    {
      question: "Does writing this way guarantee a citation?",
      answer:
        "No. Google says indexing and serving isn't guaranteed, and no engine publishes a formula for which pages it cites. These patterns make your passages easier to quote, but the page still has to be reachable, indexed and worth citing.",
    },
  ],
  content: `## What does AEO content look like?

AEO content answers a question in its first sentence or two, names what it is talking about in every passage, backs its claims with figures and sources, and uses headings, lists and tables that keep their meaning when a piece is lifted out. It reads like good reference writing, not like a page written for robots.

The reason is how [answer engines](/glossary/answer-engine) work. Google's [AI Overviews](/glossary/ai-overviews), ChatGPT search, Perplexity and Copilot read pages for the user, write an answer, and link to some of the pages they drew on as a [citation](/glossary/citation). Microsoft's guidance for Bing and Copilot says "AI assistants don't read a page top to bottom like a person would." They break content into pieces, and "These modular pieces are what get ranked and assembled into answers." Google describes something similar in classic Search: [passage ranking](/glossary/passage-ranking) is "an AI system we use to identify individual sections or "passages" of a web page to better understand how relevant a page is to a search."

So the unit you write for is the passage. Every example below uses Tasklane, a made-up project management app. The examples are illustrative, not measured results.

## How should an AEO page open?

With the answer. Here is the opening of a help page headed "Does Tasklane work offline?"

**Before:**

> At Tasklane, we know teams don't always have a perfect connection. Whether you're on a train or in a basement meeting room, staying productive matters. That's why we've thought carefully about how the app behaves when you lose signal.

**After:**

> Yes. Tasklane's desktop and mobile apps work offline: you can view, create and edit tasks without a connection, and your changes sync the next time you're online. The web app needs a connection.

The first version spends three sentences warming up and never answers. The second answers in its first word, then gives the condition that changes the answer.

Microsoft lists "Concise answers: One- to two-sentence responses that directly address a question" among the things that make content eligible for snippets, and says "AI can lift a single line or combine multiple snippets from across sites into one answer." Writers call this the [inverted pyramid](https://www.nngroup.com/articles/inverted-pyramid/). Nielsen Norman Group describes it as a structure where "the most important information (or what might even be considered the conclusion) is presented first", so readers "can stop reading at any point on the page and still come away with the main point". An engine that lifts one sentence is a reader who stopped early.

## What makes a passage self-contained?

It names its subject instead of leaning on "this", "it" or "as mentioned above". A passage that turns up in an AI answer arrives without the heading above it or the paragraph before it.

**Before:**

> This means it's much faster than the old way. It also syncs with your calendar, as we covered above.

**After:**

> Tasklane's bulk edit lets you change the due date, owner or status of up to 200 tasks at once. Tasklane also syncs task due dates to your calendar app.

Lifted alone, the first version says nothing: what is "this", and faster than what? The second names the product and the feature, and gives a number with its unit.

Microsoft's list of what makes content snippable includes "Self-contained phrasing", and it asks for "Sentences that make sense even when pulled out of context." Repeating the product name can feel clunky on the page. It is also what makes the passage safe to quote.

## How do you back up a claim?

Replace praise with a figure, and say where the figure comes from.

**Before:**

> Tasklane is the fastest, most intuitive project management tool on the market. Teams love it.

**After:**

> In Tasklane's 2026 customer survey, 318 of 450 team leads said they set up their first project in under 15 minutes. The full results and the survey questions are on Tasklane's research page.

Microsoft warns against "Unanchored claims", such as calling a product "next-gen" or "cutting-edge" with nothing behind it, and advises: "anchor claims in measurable facts." Its own example swaps "quiet dishwasher" for "42 dB dishwasher designed for open-concept kitchens". Bing's AI Performance guidance adds that "Examples, data, and cited sources help build trust when content is reused in AI-generated answers." [Google's helpful-content questions](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) ask whether a page presents information "in a way that makes you want to trust it, such as clear sourcing".

One study points the same way. In the GEO paper (Aggarwal et al., KDD 2024), the researchers rewrote web pages and measured how visible they were in answers generated by GPT-3.5 Turbo on their benchmark. Their best methods included adding citations, quotations and statistics, while keyword stuffing gave "little to no improvement". Treat that as one research result, not a rule for any engine, and only publish figures you can stand behind.

## What does a good definition sentence look like?

Term first, then what kind of thing it is, then the detail that sets it apart.

**Before:**

> Basically, it's a smarter way to see what your team is working on.

**After:**

> A Tasklane workload view is a chart that shows how many hours of tasks each team member has scheduled per week, so you can spot who is overbooked.

MDN's HTML reference is a good model. Its page on ordered lists opens: "The \`<ol>\` HTML element represents an ordered list of items". You can quote that sentence anywhere and it still makes sense. Questions that start with "what is" get answered with a definition, so give each key term on your site one sentence like this. Microsoft also suggests you "Use synonyms and related terms", because this "helps AI connect concepts". Put the everyday phrase and the formal term together once, near the start.

## When should you use a table or a list?

When the content has that shape. A [comparison of plans on price and limits](/aeo-for-saas) is tabular data, so it belongs in a real table with the unit in each column header:

| Tasklane plan | Price (US$ per user per month) | Projects | Guest users |
| --- | --- | --- | --- |
| Free | 0 | 3 | None |
| Team | 8 | Unlimited | 10 per project |
| Business | 14 | Unlimited | Unlimited |

These plans are made up. Under a table like this, add one sentence that says which option suits whom, such as: "The Free plan suits people working alone; the Team plan suits small teams that share projects with clients."

Microsoft says "Bulleted lists, numbered steps, and comparison tables break complex details into clean, reusable segments," and calls them "especially effective for how-to queries and feature comparisons". It also says to "avoid overusing them". Use a numbered list when order matters, such as setup steps, bullets when it doesn't, and plain paragraphs for explanations with reasons and trade-offs. Keep the table as text, too: Microsoft warns against "putting key information only in images".

## Do you still need an FAQ section?

A short FAQ helps when it answers questions people actually ask, with each answer first. One entry looks like this:

> **Can I import projects from a spreadsheet?**
>
> Yes. Tasklane imports CSV and XLSX files up to 10 MB. Each row becomes a task, and you match columns to fields such as owner and due date during the import.

Bing's AI Performance guidance says "Clear headings, tables, and FAQ sections help surface key information and make content easier for AI systems to reference accurately." Microsoft also favors question headings, because "Direct questions with clear answers mirror the way people search."

Don't add an FAQ to chase a Google feature, though. Google's documentation changelog says the FAQ rich result "will no longer appear in Google Search starting May 7, 2026". The section is for readers and for engines that quote answers.

## Do you have to break content into small chunks?

No, and this is where the engines differ in emphasis. Microsoft's advice centers on modular, self-contained passages. Google's guide to optimizing for its generative AI features says "There's no requirement to break your content into tiny pieces for AI to better understand it," that "Google systems are able to understand the nuance of multiple topics on a page and show the relevant piece to users," and that "There's no ideal page length".

The two fit together. Write a long page if the topic needs one, but give each section one job, a clear heading and an opening sentence that answers it. Google says "People generally appreciate it when web pages are organized by paragraphs and sections, along with headings that provide a clear structure to navigate content." That is the structure Microsoft asks for, without cutting the page into fragments.

Google also says "You don't need to write in a specific way just for generative AI search." Its main advice is non-commodity content, explaining that "a first-hand review provides a unique perspective based on personal experience, whereas a summary of existing content simply restates information already available elsewhere." The patterns in this post make good material easier to quote. They can't make a rehash worth citing.

## How do you check your own content?

Take one page and read the first paragraph of each section on its own. Ask:

- Does the first sentence answer the heading?
- Does every passage name its subject, with no "this" or "it" pointing back?
- Does each number come with its unit and its condition?
- Does each claim that matters link to its source, or to your own data?
- Are comparisons in a real table and steps in a numbered list?

The free [Citability Checker](/tools/citability-checker) runs checks like these on any URL, including the length of the opening passage, question-shaped headings, paragraphs that open with "this" or "it", lists and tables, sources and dates. Treat its score as a to-do list: no engine publishes a citability score. For the full method with exercises, work through [Lesson 3: Writing citable content](/lessons/writing-citable-content). If you're new to the field, start with [what AEO is](/blog/what-is-aeo), and for Google's own requirements read [how to get cited in Google AI Overviews](/blog/get-cited-in-google-ai-overviews).
`,
  sources: [
    BING_AI_ANSWERS,
    BING_AI_PERFORMANCE,
    GOOGLE_AI_OPTIMIZATION,
    GOOGLE_AI_FEATURES,
    GOOGLE_RANKING_SYSTEMS,
    GOOGLE_HELPFUL,
    GOOGLE_DOC_UPDATES,
    NNG_INVERTED_PYRAMID,
    MDN_OL,
    GEO_PAPER,
  ],
};
