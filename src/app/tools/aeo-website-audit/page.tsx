import ToolPage from "@/components/tools/ToolPage";
import { TOOLS, toolPath } from "@/lib/tools";
import { pageMetadata } from "@/lib/seo";
import WebsiteAudit from "./WebsiteAudit";

const tool = TOOLS.find(t => t.slug === "aeo-website-audit")!;
export const metadata = pageMetadata({
  title: "Free AEO website audit with downloadable report",
  description: tool.summary,
  path: toolPath(tool.slug),
});

export default function AuditPage() {
  return (
    <ToolPage tool={tool}
      intro={<p>Check a public page for crawler access, answer clarity, sources and structured data. Download a prioritized list of fixes with links to the lessons that explain them. No account required.</p>}
      howItWorks={<>
        <p>We fetch the page and check the final address against the site’s robots.txt rules for search crawlers. Training bots are separate. A rule that allows a page cannot tell us whether a firewall will let a specific crawler through.</p>
        <p>Our checklist reads up to one megabyte of the original HTML without running scripts. It looks for signals such as a clear opening answer, descriptive headings and readable JSON-LD. It does not validate every schema property or judge factual accuracy.</p>
        <p>We list failed checks first, followed by items to review and checks that passed. Use judgment when applying the suggestions. A short contact page may have no reason to include a table or an author.</p>
      </>}
      faqs={[
        { question: "Does this audit cover my entire site?", answer: "Each run checks one URL. Try your homepage, a key product page and a guide to compare different page layouts." },
        { question: "Will passing all checks get me cited?", answer: "No. The report describes observable page characteristics. Track real prompts and source links separately to measure results." },
        { question: "What should I submit?", answer: "Use a public URL with no personal details, credentials or private tokens. We send it to our server to fetch the page. The report download is created in your browser." },
      ]}>
      <WebsiteAudit />
    </ToolPage>
  );
}
