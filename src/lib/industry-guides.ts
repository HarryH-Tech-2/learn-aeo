export const guides = [
  {
    slug: "aeo-for-saas", audience: "SaaS", focus: "Plan comparisons and product docs",
    seoTitle: "AEO for SaaS pricing and product documentation",
    imageAlt: "A laptop showing two software plans beside a padlock and an access card.",
    teaser: "Make it clear which features each plan includes and when an exception applies.",
    summary: "Learn how to align SaaS pricing pages and help docs for AI search. Test plan limits, add-ons and guest access with a worked SSO example and a CSV worksheet.",
    question: "Which plan lets contractors sign in with SSO?",
    example: "Studio supports single sign-on (SSO) for employees. Contractors can use SSO on Studio with a guest license and an invitation from the workspace owner. The Starter plan supports email sign-in only.",
    steps: [
      ["Collect the exceptions", "Ask support for the last five questions about access. Mark which answers change with plan, role or region. Make a row for each combination that changes the decision."],
      ["Reconcile pricing and documentation", "Read the pricing page beside the onboarding guide. If one says “all users” while the other excludes guests, ask the product owner which rule applies. Update both pages together."],
      ["Test the edge case", "Compare answers to “Does Studio include SSO?” and “Does Studio include SSO for contractors?” Record the plan and the guest condition separately. A correct plan with a missing condition is still a failed check."],
    ],
    measure: "Track the fraction of answers that get both the plan and the exception right. Save the cited URL to see which page needs the next edit.",
    lessons: [3, 6, 12], tool: "citability-checker",
  },
  {
    slug: "aeo-for-ecommerce", audience: "ecommerce", focus: "Product variants and availability",
    seoTitle: "AEO for ecommerce product pages and shopping feeds",
    imageAlt: "Two sizes of navy backpack with a product tag and shipping box.",
    teaser: "Check that price and stock match the exact size and color a shopper selects.",
    summary: "Audit ecommerce product pages for AI shopping answers. Check variant URLs, stock and prices across your product markup, feed and checkout with a free worksheet.",
    question: "Can I get the navy 20 L backpack for under $80?",
    example: "The navy 20 L pack costs $74 before shipping and is in stock. The 30 L pack costs $89. Select the 20 L option to see the $74 price.",
    steps: [
      ["Choose a variant people mix up", "Open the product link in a fresh browser. Record the SKU, selected size, color, currency and price. Check whether copying the URL preserves that selection."],
      ["Check the same SKU in three places", "Compare the displayed offer with the matching Product and Offer markup and the exported merchant feed row. Separate a stale sale price from a mismatch caused by the wrong variant."],
      ["Trace the update", "After a real price or stock change, log when each surface updates. If the feed lags behind the page, check the export schedule before editing the description."],
    ],
    measure: "Count correct variant, price and stock answers separately. Record location, currency and time so regional pricing does not look like a mistake.",
    lessons: [4, 9, 11], tool: "schema-generator",
  },
  {
    slug: "aeo-for-agencies", audience: "agencies", focus: "Client audits and repeatable reports",
    seoTitle: "AEO for agencies and client visibility reports",
    imageAlt: "A magnifying glass over a blue bar chart and a stack of reports.",
    teaser: "Build a client report that separates brand mentions, citations and visits.",
    summary: "Build a repeatable AEO audit for agency clients. Calculate mention and citation rates, interpret changes and track prompts with a free reporting worksheet.",
    question: "Did our client become more visible in AI search this month?",
    example: "In this sample of 20 answers, eight named the client and three linked to its website. That gives a 40% mention rate and a 15% citation rate. Last month used different prompts, so we have no comparable trend yet.",
    steps: [
      ["Agree on the comparison", "Choose a discovery question, a comparison and a purchase question for each service. Save the wording, locale, engine and date. Record the client’s domain and its approved brand aliases."],
      ["Keep the denominator visible", "Count each answer once per metric. Keep answers without a citation in the sample. Split any new questions into a separate cohort so the old trend remains usable."],
      ["Assign one next action", "Choose one recurring gap and attach the exact answer, cited page, owner and retest date to the ticket. Share the raw counts and the limitation alongside your recommendation."],
    ],
    measure: "Compare like-for-like runs. Report referral visits separately and flag any platform or prompt changes that could explain a shift.",
    lessons: [1, 7, 8], tool: "share-of-voice-tracker",
  },
  {
    slug: "aeo-for-local-businesses", audience: "local businesses", focus: "Hours and location pages",
    seoTitle: "AEO for local businesses and location pages",
    imageAlt: "A bicycle repair shop with a blue awning beside a map pin.",
    teaser: "Help customers find the right branch, opening hours and service availability.",
    summary: "Improve local search answers with accurate branch pages, Google Business Profile hours and service details. Test your listings with a free AEO worksheet.",
    question: "Can I pick up a repair at the West Street branch on Sunday?",
    example: "West Street opens on Sundays from 10 am to 4 pm for retail purchases. Repair pickup is available Monday through Saturday only. The nearby Hill Road branch accepts Sunday pickups until 2 pm.",
    steps: [
      ["Build a branch record", "Ask the manager to confirm the public phone number, street address, standard hours and any service-specific cutoff. Note holiday changes separately."],
      ["Check the public view", "Compare the branch page, its LocalBusiness markup and each managed map listing. Look for a shared phone number or pickup policy that has accidentally been copied to every location."],
      ["Test nearby alternatives", "Try the question with and without the branch name. Record the search location and follow the source link. Correct the underlying listing before reporting a stale answer."],
    ],
    measure: "For each branch, record how often the answer selects the right location and gives the correct service hours. Keep generic store hours in a separate column.",
    lessons: [4, 10, 12], tool: "aeo-website-audit",
  },
  {
    slug: "aeo-for-b2b", audience: "B2B", focus: "Procurement questions and evidence",
    seoTitle: "B2B AEO for procurement and vendor comparisons",
    imageAlt: "A file folder and an arrow pointing to a stack of servers.",
    teaser: "Answer procurement questions with scope, limits and evidence buyers can check.",
    summary: "Learn B2B answer engine optimization with a procurement example. Document scope, link to evidence and test AI answers about migration limits and pricing.",
    question: "Can our team migrate historical records during onboarding?",
    example: "Standard onboarding includes up to 12 months of order history from a CSV export. Older records require a separate migration estimate. The import guide lists the fields and file limits.",
    steps: [
      ["Start with a decision", "Choose a question that regularly delays a deal. Remove customer names and confidential details. Separate what a prospect needs to know from the private terms of an individual contract."],
      ["Publish a verifiable answer", "Ask the delivery team to confirm the scope. Link to a public sample template or implementation guide. Add the owner and review date so a buyer can assess the evidence."],
      ["Check the evidence trail", "Ask the same question as a buyer, then as an implementation lead. Open the cited sources. Flag any old partner page that still presents a custom arrangement as the standard offer."],
    ],
    measure: "Count accurate answers that preserve the limit and link to a current source. Ask sales whether the revised page resolves the original objection.",
    lessons: [3, 5, 8], tool: "aeo-website-audit",
  },
] as const;

export type Guide = (typeof guides)[number];
export const guideDate = "2026-12-17";
export const guideImage = (slug: Guide["slug"], small = false) => `/guides/${slug}${small ? "-small" : ""}.webp`;

export const researchPath = "/research/repeat-ai-citations";
export const researchTitle = "How often do AI answers cite the same domain again?";
