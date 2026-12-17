import type { BlogPost } from "@/lib/blog-posts";

export const post: BlogPost = {
  slug: "aeo-audit-checklist",
  title: "How to run your first AEO audit on one page",
  metaTitle: "AEO audit checklist for beginners with a free template",
  excerpt: "Follow a bike shop’s booking question from the search result to the checkout. Find the missing detail, fix the page and check the answer again.",
  metaDescription: "Run your first AEO audit with a free checklist. Check crawler access, indexing, answer quality and citations on one page, then see how to test your edits.",
  quickAnswer: "An AEO audit checks whether an answer engine can reach a page, find a reliable answer and cite the right source. Start with one customer question, check access and indexing, compare the page with the facts, then record what needs fixing and how you will retest it.",
  imageAlt: "A magnifying glass highlights a line on a web page beside three audit checks.",
  relatedSlugs: ["how-to-measure-aeo","what-does-aeo-content-look-like","how-to-optimize-for-aeo"],
  faqs: [
    {
      question: "What is the difference between an SEO audit and an AEO audit?",
      answer: "An SEO audit typically checks search visibility, technical health and content across a site. An AEO audit adds a question-level test. Can someone give the correct answer, including exceptions, using the page they cite? Both depend on accessible, trustworthy pages.",
    },
    {
      question: "Can I do an AEO audit for free?",
      answer: "Yes. You can compare a public page with its underlying policy, inspect the visible answer and check the links in AI responses for free. For Google’s indexing details you need access to that site’s Search Console property.",
    },
    {
      question: "What is a good AEO audit score?",
      answer: "There is no universal passing score. Treat a wrong price, a missing condition or a blocked public page as a specific finding. Record the evidence and check the fix even if every other check passes.",
    },
    {
      question: "Do I need FAQ schema to appear in AI answers?",
      answer: "Google says no special structured data is required for its generative search features. Add a question and answer when it helps the reader, and make sure any markup you use agrees with the visible content.",
    },
  ],
  date: "December 17, 2026",
  publishedAt: "2026-12-17",
  category: "Guides",
  image: "/blog/aeo-audit-checklist.webp",
  content: `## What should you audit first?

Choose a page where a wrong answer costs someone time or money. A customer who turns up at a bike shop expecting to collect a trailer will remember the wasted trip long after they forget which search tool sent them there.

Imagine you run a bike hire shop with two branches. A customer asks, **“Can I hire a child trailer at the station on Sunday?”** The shop’s booking system lets you reserve a trailer only at the riverside branch. Both branches open on Sunday. The hire page says “Child trailers available daily” and shows a photograph of the station.

This fictional shop has a useful problem for anyone learning [answer engine optimization](/blog/what-is-aeo). The page is easy to read. A short answer lifted straight from it could still send a family to the wrong place.

[Download the one-page AEO audit checklist (CSV)](/worksheets/aeo-audit-checklist.csv). Open it in a spreadsheet and duplicate the sheet for each page. Keep the example row until you have written your first finding.

## How do you establish the correct answer?

Write the answer you expect before opening a search tool. Ask the person who manages bookings to confirm the rule. Save the source, the date and the exact condition that changes the decision. For this exercise, assume the booking system and the manager agree.

| Audit field | Bike shop example |
| --- | --- |
| Customer question | Can I pick up a child trailer at the station on Sunday? |
| Correct answer | No. Trailers are collected at Riverside only. |
| Evidence | Branch pickup options in the booking system |
| Page to check | The public child trailer hire page |
| Cost of a mistake | The customer travels to the wrong branch |

Now change one detail at a time. Try “Can I collect a trailer at Riverside on Sunday?” and “Can I collect one at the station on Monday?” If the answer changes with the day when only the branch matters, you have found a specific misunderstanding to investigate.

## Can search engines reach the page?

Run the exact public URL through the [free AEO website audit](/tools/aeo-website-audit). It checks the HTML it receives and the site’s robots.txt rules. Save the report before making changes. A successful fetch tells you what this tool could retrieve at that moment. You still need to check what the relevant search service can see.

For ChatGPT search, review the rule that applies to OAI-SearchBot on the hire page’s path. [OpenAI’s crawler documentation](https://developers.openai.com/api/docs/bots) explains how its search crawler and GPTBot, which relates to model training, have separate controls. A rule for GPTBot alone cannot tell you whether search access is open.

If the page loads in your browser but the tool cannot fetch it, check the response code and ask the site owner to review the server logs. A login screen, an expired redirect or a firewall challenge can each explain the difference. Keep customer booking records private. The public page needs the collection rule, never the reservation details.

## Is Google using the right URL?

For a site you manage, open [URL Inspection in Google Search Console](https://support.google.com/webmasters/answer/9012289?hl=en) and paste the hire page URL. Look at the indexed result first. Record the indexing status and Google’s selected canonical URL when available. The canonical is the version Google chose to represent a set of duplicate pages.

Suppose Google chose a general bike hire page. Open that page too. Does it include the trailer restriction? If two almost identical location pages point to one general page, check with the site owner whether that consolidation was intentional. Changing a canonical tag without understanding the page structure can hide the original problem.

Next, run a live test and inspect the rendered HTML for “Riverside”. The live test tells you about a current fetch. Only the indexed report can tell you which canonical Google selected. Save both results if they disagree.

[Google’s guidance for AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says a page needs to be indexed and eligible for a search snippet, and the site must be included in Google’s generative search features. Check the site’s settings and any preview restrictions before spending an afternoon rewriting the page. Meeting those conditions leaves the choice of sources to Google.

## Does the answer survive outside its original page?

Copy just the passage about trailers into a blank document. Give it to a colleague without the headline, photograph or booking widget. Ask them where they would go on Sunday and which words helped them decide.

**Before**

“Child trailers available daily. Book online and collect from us.”

**After**

“Collect child trailers at our Riverside branch only, including on Sundays. The Station branch hires bikes but has no trailers. Choose Riverside in the booking form to check availability for your date.”

The rewrite separates the pickup policy from stock availability. It gives the customer a next step without promising that a trailer is in stock. The location sits in the same sentence as the item, so the reader can understand the rule even if they see only that sentence.

Check the branch pages, booking form, captions and any comparison table for conflicting wording. A clear paragraph on one page cannot settle a disagreement between two official pages. If the Station page still advertises trailers, give that correction an owner too. For more practice, try the [before and after examples for citable content](/blog/what-does-aeo-content-look-like).

## How do you test AI answers and citations?

Ask the three questions in separate fresh conversations with web search enabled. Record the wording, service, date, location setting if visible, answer and linked URLs. Repeat the questions under comparable conditions. Keep the runs that return no citations.

Open each linked page and find the passage supporting the pickup instruction. A link to the shop’s homepage might establish that the shop exists while saying nothing about trailers. Mark that as a weak source for this question even if the answer happens to be right.

| What you observe | What to investigate next |
| --- | --- |
| Wrong branch, own page cited | Look for ambiguous wording or an out-of-date copy. |
| Wrong branch, directory cited | Check the directory listing and request a correction if needed. |
| Right branch, no link | Record a correct answer and leave the citation field empty. |
| Right branch, hire page cited | Save the supporting passage and test the other branch. |

## What belongs in the final audit report?

Write a finding someone else can act on. For the shop, the content editor owns the pickup wording. The booking manager verifies the rule. The acceptance test is that a reader can identify the correct branch for both Sunday and Monday from the public page alone.

Check the live page as soon as the edit ships. Log the change date and schedule a second review after you have evidence the updated version has been crawled. If the page now passes the reader test but an engine still gives an old answer, look at the date and source of that answer before editing again.

Once you can explain a single finding from evidence to fix, expand the exercise to your most important pages. Use the same questions in the [AEO measurement worksheet](/blog/how-to-measure-aeo) to see whether correct answers and citations change together.`,
  sources: [
    {
      title: "Overview of OpenAI Crawlers",
      publisher: "OpenAI",
      url: "https://developers.openai.com/api/docs/bots",
      accessed: "2026-12-17",
    },
    {
      title: "URL Inspection tool",
      publisher: "Google Search Console Help",
      url: "https://support.google.com/webmasters/answer/9012289?hl=en",
      accessed: "2026-12-17",
    },
    {
      title: "Google’s guide to optimizing for generative AI features on Google Search",
      publisher: "Google Search Central",
      url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide",
      accessed: "2026-12-17",
    },
  ],
};
