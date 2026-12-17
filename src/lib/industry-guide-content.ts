import type { Guide } from "./industry-guides";

type GuideBody = {
  answer: string;
  problem: string;
  diagnosis: string;
  columns: [string, string, string];
  rows: [string, string, string][];
  workflow: string;
  publish: [string, string];
  caution: string;
  tests: [string, string][];
  score: string;
  toolTip: string;
  faq: { question: string; answer: string }[];
  sources: [string, string, string][];
  related: Guide["slug"];
};

// The examples, expected answers and scoring rules describe a practice audit.
// Keep the platform documentation separate from these editorial examples.
export const guideBodies: Record<Guide["slug"], GuideBody> = {
  "aeo-for-saas": {
    answer: "Answer engine optimization (AEO) for SaaS helps buyers work out whether a product fits their needs. State the feature, plan, user role and limits together on the pricing page. Link to public setup instructions that use the same terms.",
    problem: "Why do AI answers get SaaS plans wrong?",
    diagnosis: "A pricing grid might put a checkmark beside single sign-on while the setup guide limits access to employees. A buyer inviting contractors needs a third fact hidden in a support reply. Read each page on its own. If a reader could reasonably infer that every user qualifies, add the missing condition where you first mention the feature.",
    columns: ["Buyer’s question", "Best place to answer", "What the page should say"],
    rows: [
      ["Which plan includes SSO?", "Pricing comparison", "Name the first eligible plan and flag any guest charges beside the feature."],
      ["Can I invite an external designer?", "Guest access guide", "Identify who can issue invitations and which license the guest needs."],
      ["How do I enable it?", "Setup instructions", "List prerequisites, show the current setting and explain how to confirm success."],
      ["Does this apply to my old plan?", "Plan change history", "Give the effective date, former plan name and rules for existing accounts."],
    ],
    workflow: "How do you align pricing, help docs and release notes?",
    publish: ["Make the rule visible before sign-in", "Keep setup screens private. Publish a short eligibility paragraph on the open web, with a link labeled “Set up SSO for guests.” Open it in a signed-out browser and check that the buyer can read the prerequisites. Repeat the test when a feature changes tiers."],
    caution: "A common mistake is to rename a plan on the pricing page while the help center still uses its previous name. Keep a dated mapping between the two names and explain whether entitlements changed. Otherwise a perfectly accurate quote from last year can lead to the wrong purchase today.",
    tests: [
      ["What is the cheapest plan with SSO?", "Studio is the first eligible plan in this example."],
      ["Can contractors use SSO on Studio?", "Yes, with a guest license and an owner invitation."],
      ["Can a Starter customer enable SSO by inviting a guest?", "No. Starter supports email sign-in only."],
    ],
    score: "Suppose a test produces ten answers to the contractor question. Eight name Studio, but only five include both requirements. Report 8/10 for plan accuracy and 5/10 for complete answers. Review the cited pages for the three partial answers first.",
    toolTip: "Check the public pricing page for a clear opening answer and readable headings. Verify the actual entitlements with the product team.",
    faq: [
      { question: "Should every feature have a comparison page?", answer: "Create one when the buyer has a distinct decision to make and you can document meaningful differences. A single comparison table is easier to maintain for a dozen minor variations of the same question." },
      { question: "How should I describe a feature that costs extra?", answer: "State the base plan, add-on name, billing unit and any minimum quantity in the same paragraph. If the price depends on usage, include a worked calculation with its assumptions and a link to current rates." },
      { question: "Is there special SaaS markup for AI answers?", answer: "Google specifies no special markup for generative search. SoftwareApplication can describe eligible software for Google Search. Check the requirements for that feature before using it and keep exceptions in the visible product copy." },
    ],
    sources: [
      ["Google Search Central", "Software app structured data", "https://developers.google.com/search/docs/appearance/structured-data/software-app"],
      ["Google Search Central", "Guidance for generative AI features", "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"],
    ],
    related: "aeo-for-b2b",
  },
  "aeo-for-ecommerce": {
    answer: "Answer engine optimization (AEO) for ecommerce helps shoppers find the exact product they can buy. Give each variant a link that opens the right selection. Match its size, color, price, currency and stock across the product page, structured data, shopping feed and checkout.",
    problem: "Why does an AI shopping answer show the wrong price?",
    diagnosis: "A product family can contain multiple valid prices. A category page might advertise a backpack “from $74” while the shared link opens a larger $89 model. Before changing the copy, follow the exact link from the answer in a clean browser. Note the selected variant and which country the store thinks you are in.",
    columns: ["Where to look", "Example for SKU NAV-20", "What a mismatch suggests"],
    rows: [
      ["Product page", "Navy, 20 L, USD 74, in stock", "The URL may reset the size or show the lowest family price."],
      ["Product and Offer markup", "NAV-20, 74.00, USD, InStock", "The page template may reuse the default variant’s offer."],
      ["Shopping feed", "NAV-20 with a direct link to the 20 L size", "A feed rule may group sizes under one item identifier."],
      ["Cart and checkout", "One NAV-20 at USD 74 before shipping", "An expired promotion or a regional price may still be shown upstream."],
    ],
    workflow: "How do you fix conflicting product information?",
    publish: ["Publish a link that survives a fresh visit", "Copy the selected variant URL into a private window. Check the image, size selector, price and add-to-cart action. For a family of variants on one page, Google documents how to connect ProductGroup and Product entries. Use a distinct SKU for each item and group only genuine variants."],
    caution: "A price below $80 before shipping does not answer a question about the delivered cost. If the customer asks for a delivered total, use a known destination and include applicable charges. Say what information is still needed when a total cannot be calculated.",
    tests: [
      ["Which navy backpack costs less than $80 before shipping?", "The 20 L model at USD 74."],
      ["What does the 30 L navy backpack cost?", "USD 89. A price of USD 74 belongs to a different size."],
      ["Can I buy the 20 L pack for under $80 delivered?", "Shipping and destination are unknown. A delivered total needs more information."],
    ],
    score: "In an example set of 12 answers, ten select the correct size and eight of those also quote the right price. That is 8/12 fully correct for size and price. Keep the four failures and label each as a selection error or a pricing error. Check whether they share a source.",
    toolTip: "Draft the Product markup for one item. For a whole product family, follow the variant documentation below and validate the final page.",
    faq: [
      { question: "Does every size need a separate product page?", answer: "A single page can support several sizes. Google’s variant guidance calls for an address that preselects each variant directly. Check that the selected size, picture and offer survive when a shopper opens the link on a different device." },
      { question: "What should I change when a size sells out?", answer: "Update the affected item’s availability on the page, in the offer data and in the feed. Check the cart too. Keep other sizes available if customers can still order them and make any alternative clearly identifiable." },
      { question: "Which page should answer a comparison question?", answer: "Use a buying guide for trade-offs such as capacity, fit or use case. Link each recommendation to the selected item. Keep current stock and transaction details on the product page where the customer can verify them." },
    ],
    sources: [
      ["Google Search Central", "Product variant structured data", "https://developers.google.com/search/docs/appearance/structured-data/product-variants"],
      ["Google Merchant Center", "Price requirements", "https://support.google.com/merchants/answer/6324371?hl=en"],
      ["Google Merchant Center", "Availability requirements", "https://support.google.com/merchants/answer/6324448?hl=en"],
    ],
    related: "aeo-for-local-businesses",
  },
  "aeo-for-agencies": {
    answer: "Answer engine optimization (AEO) for agencies starts with a repeatable audit of how clients appear in AI answers. Use the same questions each reporting period. Track brand mentions, links to the client’s site and factual accuracy separately, then recommend one change the client can verify.",
    problem: "What belongs in a client’s AI visibility report?",
    diagnosis: "Begin with a decision the client can act on. For a fictional payroll vendor called Finch Payroll, the brief might be to find out whether buyers can discover its monthly plan and understand the cancellation rules. A list of screenshots showing the brand gives the client little guidance about what to fix. A record of which pages supply the wrong terms gives the account team a place to start.",
    columns: ["Metric", "Counting rule", "Example from 20 answers"],
    rows: [
      ["Mention rate", "Count each answer that names the client once.", "8 of 20 answers, or 40%."],
      ["Owned citation rate", "Count answers with at least one source link to an approved client domain.", "3 of 20 answers, or 15%."],
      ["Third-party coverage", "Count answers linking to an independent page that discusses the client.", "5 of 20 answers, or 25%. This can overlap with owned citations."],
      ["Referral visits", "Use the client’s analytics for the same period and document which referrers you included.", "Report separately. An answer alone cannot establish a visit."],
    ],
    workflow: "How do you run a repeatable agency audit?",
    publish: ["Keep an evidence log the client can inspect", "For each run, save the exact prompt, answer, source links, date, product, mode and location. Record failures to generate an answer separately. Give a second reviewer a small sample with ambiguous brand names and agree on how to score those cases before publishing the totals."],
    caution: "A branded prompt such as “Does Finch Payroll have a monthly plan?” practically supplies the mention. Keep branded accuracy tests separate from unbranded discovery questions. For the example below, assume the client has confirmed a monthly plan with no annual commitment.",
    tests: [
      ["Which payroll tools offer monthly plans for a ten-person team?", "Record unsolicited mentions and links. There is no required brand in this discovery test."],
      ["Can I pay monthly with Finch Payroll?", "A correct answer confirms monthly billing and identifies a source for the claim."],
      ["Does the Finch Payroll monthly plan require a year’s commitment?", "No annual commitment. Check that the linked terms support the answer."],
    ],
    score: "If the same 20 discovery tests yield eight mentions in April and ten in May, report a change from 40% to 50%, or ten percentage points. That represents two additional mentions. Repeat the sample before treating the change as a pattern. A change in model or search mode belongs in the report.",
    toolTip: "Paste a set of saved answers into the tracker to compare mentions and links. Review ambiguous names manually before sharing the report.",
    faq: [
      { question: "How many prompts should an agency track?", answer: "Start with a manageable pilot. For example, take five real discovery questions and repeat each four times on one platform. This gives 20 answers to review. Expand into a separate set for a new market or service and label the limits of each sample." },
      { question: "Can we add Bing’s citation count to our own results?", answer: "Keep the totals separate. Bing’s AI Performance report aggregates citations across supported experiences. Your sample counts answers to selected prompts. A single answer may include several citations, so these measures have different units." },
      { question: "What should we deliver when the client has zero citations?", answer: "Confirm the target pages are public, then inspect the sources that did appear. Pick one missing comparison, outdated fact or unsupported claim. Give the client a proposed edit and a date to repeat the same questions, without promising placement." },
    ],
    sources: [
      ["Microsoft Bing", "How AI Performance counts citations and cited pages", "https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/"],
      ["Google Search Central", "Guidance for generative AI features", "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"],
    ],
    related: "aeo-for-saas",
  },
  "aeo-for-local-businesses": {
    answer: "Answer engine optimization (AEO) for local businesses helps customers find the right location for a specific service. Publish the branch address, regular hours, service cutoffs and temporary changes together. Check that the website and map listings describe the same place.",
    problem: "Why do customers get sent to the wrong branch?",
    diagnosis: "A search for an open bike shop and a search for a place to pick up a repaired bike sound similar. The first needs the store’s opening hours. The second depends on the repair counter. If both branches share a generic services page, even a correct opening time can send someone on a wasted trip.",
    columns: ["Fact to verify", "West Street example", "Where to check it"],
    rows: [
      ["Public opening hours", "Sunday, 10 am to 4 pm for shopping", "Storefront sign, branch page and regular hours on the business listing."],
      ["Repair collection", "Monday to Saturday only", "Workshop booking system, collection email and service hours."],
      ["Alternative branch", "Hill Road offers Sunday collection until 2 pm", "Confirm the repair is ready at that location before directing the customer there."],
      ["One-off change", "Closed for a staff training day", "Check the specific date with the manager and remove expired notices afterward."],
    ],
    workflow: "How do you audit a location page and its listings?",
    publish: ["Separate normal hours from service hours", "Put the branch name and address above the booking link. Label each service schedule and include the local time zone where customers cross time zones. In Google Business Profile, set regular hours first, then use More hours when the relevant service is available. Have the branch manager check the live result."],
    caution: "A useful test is to ask a colleague unfamiliar with the branch to plan a visit using only the page. Can they identify the correct door, the last collection time and the number to call? Add those details before writing another page targeting a nearby neighborhood.",
    tests: [
      ["Can I shop at West Street at 3 pm on Sunday?", "Yes. Retail is open until 4 pm on a normal Sunday."],
      ["Can I collect my repaired bike from West Street at noon on Sunday?", "No. Sunday retail hours do not apply to collections."],
      ["Which branch offers Sunday repair pickup?", "Hill Road until 2 pm. Confirm where the bike is held."],
    ],
    score: "Suppose nine of ten answers give the right store hours but only four give the right collection rule. The urgent issue is service accuracy at 4/10. Follow the links in the six failures to see whether they point to a shared booking page, an old directory entry or the branch itself.",
    toolTip: "Run the audit on the branch URL to inspect its public HTML. Compare any hours it exposes with the actual booking schedule and map listing yourself.",
    faq: [
      { question: "Does every branch need its own location page?", answer: "A dedicated page is useful when a branch has its own address, services or schedule. Include directions, contact details and booking instructions specific to that location. A service area with no physical branch should be described accurately on the relevant service page." },
      { question: "How should I handle departments with different hours?", answer: "Show the schedules separately on the page. Google documents openingHoursSpecification for opening times and department for distinct departments with their own details. Use the department option only when it reflects how the business actually operates." },
      { question: "What if an AI answer still gives old hours?", answer: "Open the cited source and check the branch, date and service. Correct the source you control or send the listing owner a public reference. Record when the correction went live and repeat the same query from the same location." },
    ],
    sources: [
      ["Google Business Profile", "How to set More hours", "https://support.google.com/business/answer/9876800?hl=en"],
      ["Google Search Central", "Local business structured data and department hours", "https://developers.google.com/search/docs/appearance/structured-data/local-business"],
    ],
    related: "aeo-for-ecommerce",
  },
  "aeo-for-b2b": {
    answer: "Business-to-business answer engine optimization (B2B AEO) helps buying teams verify what a vendor offers. Publish direct answers to procurement questions, name the conditions that change the answer and link each claim to evidence the buyer can inspect without booking a demo.",
    problem: "Which B2B questions deserve a public answer?",
    diagnosis: "Look at the last few deals that stalled after a promising demo. Find the point where the internal champion had to ask another team for help. “Do you support migration?” may be easy to answer. The harder question is whether a buyer with three years of order history can use the standard onboarding package. That is the detail a procurement team needs to compare proposals.",
    columns: ["Buyer", "Question to resolve", "Evidence to publish"],
    rows: [
      ["Operations lead", "Will historical orders appear in the new system?", "A migration guide that names supported records and the standard date range."],
      ["Implementation lead", "Can we use our existing export?", "A sample CSV with fictitious rows, required columns and examples of rejected values."],
      ["Procurement manager", "Which work will cost extra?", "An onboarding scope table with inclusions, exclusions and a route to request an estimate."],
      ["Internal sponsor", "Who can confirm an exception?", "A named team, current review date and link to the relevant support process."],
    ],
    workflow: "How do you turn a sales objection into a citable page?",
    publish: ["Give reviewers one public reference", "Use a stable address for the migration guide. Link to it from pricing, implementation and partner pages using specific text such as “Order import limits and CSV template.” Ask the implementation team to walk through a sample import and confirm the instructions before the next release."],
    caution: "Keep public product limits separate from customer-specific commitments. If one buyer received a custom migration, avoid turning that exception into a general feature claim. A useful public answer states the default package and explains exactly when to ask for a separate assessment.",
    tests: [
      ["Can we migrate six months of order records from CSV?", "Yes, within the standard time window, subject to the supported fields."],
      ["Is a three-year history included in standard onboarding?", "No. More than 12 months needs a separate estimate."],
      ["Is there a fixed price for importing three years?", "The example gives no fixed fee. Ask for an estimate."],
    ],
    score: "Imagine six procurement answers all say migration is available. Four mention the 12-month limit and two of those cite the current scope page. Report 4/6 for scope accuracy and 2/6 for accurate answers with evidence. Ask sales which missing detail still triggers follow-up calls.",
    toolTip: "Audit the public scope page, then follow the evidence links while signed out. Verify that the example file contains only invented data and matches the documented fields.",
    faq: [
      { question: "How can a B2B company answer pricing questions without listing a fee?", answer: "Explain what the standard package covers, what changes the quote and what information the buyer needs to provide. For migration, list record volume, date range and source format. Label any sample estimate with its assumptions." },
      { question: "What if a supporting document has to stay private?", answer: "Publish an approved summary of its scope, date and owner. Explain who can request access. Keep private reports and customer files behind the appropriate access controls. A public summary should make only claims your team can defend." },
      { question: "How does B2B AEO differ from SaaS AEO?", answer: "A SaaS plan comparison helps someone choose a tier. A procurement review often spans delivery scope, integration work and internal approval. For enterprise software, connect the plan comparison to a separate implementation guide so both questions are easy to verify." },
    ],
    sources: [
      ["Google Search Central", "Helpful content, clear sources and authorship", "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"],
      ["Google Search Central", "Crawlable links and descriptive link text", "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"],
    ],
    related: "aeo-for-saas",
  },
};
