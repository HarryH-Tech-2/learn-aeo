import FaqList from "@/components/FaqList";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import LessonDiagram from "@/components/lesson/LessonDiagram";
import { guideDate, guideImage, guides, researchPath, type Guide } from "@/lib/industry-guides";
import { guideBodies } from "@/lib/industry-guide-content";
import { LESSON_CATALOG, lessonPath } from "@/lib/lesson-catalog";
import { TOOLS, toolPath } from "@/lib/tools";
import { absoluteUrl } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, resourceSchema } from "@/lib/schema";
import styles from "./guide.module.css";

type Props = { params: Promise<{ guide: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map(g => ({ guide: g.slug }));
}

async function getGuide(params: Props["params"]) {
  const { guide } = await params;
  return guides.find(g => g.slug === guide) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const g = await getGuide(params);
  return pageMetadata({
    title: g.seoTitle, description: g.summary, path: `/${g.slug}`,
    type: "article", image: guideImage(g.slug),
  });
}

const sections = [
  ["priorities", "What to check"], ["example", "Worked example"], ["checklist", "Action checklist"],
  ["measure", "Test and measure"], ["faq", "Common questions"], ["sources", "Sources"],
];

function Worksheet({ slug }: { slug: Guide["slug"] }) {
  const rows = [
    ["Example prompt", "What to check", "Date", "Platform and mode", "Location", "Run", "Answer", "Cited URL", "Result", "Next action"],
    ...guideBodies[slug].tests.map(([prompt, check]) => [prompt, check, "", "", "", "", "", "", "", ""]),
  ];
  const csv = rows.map(row => row.map(cell => '"' + cell.replaceAll('"', '""') + '"').join(",")).join("\r\n");
  return (
    <a className={styles.download} download={slug + "-worksheet.csv"} href={"data:text/csv;charset=utf-8,%EF%BB%BF" + encodeURIComponent(csv)}>
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path d="M10 2v11m-5-5 5 5 5-5M3 13v4h14v-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Download worksheet (CSV)
    </a>
  );
}

export default async function GuidePage({ params }: Props) {
  const g = await getGuide(params);
  const body = guideBodies[g.slug];
  const title = `AEO for ${g.audience}`;
  const path = "/" + g.slug;
  const tool = TOOLS.find(t => t.slug === g.tool)!;
  const related = guides.find(other => other.slug === body.related)!;
  const steps = [...g.steps, body.publish];
  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <JsonLd data={[
          breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Industry guides", path: "/course#industry-guides" }, { name: title, path }]),
          resourceSchema({
            path, headline: title, description: body.answer, datePublished: guideDate,
            image: { url: absoluteUrl(guideImage(g.slug)), width: 1200, height: 630, caption: g.imageAlt },
            sources: body.sources.map(([, , url]) => url),
          }),
          faqSchema(body.faq, absoluteUrl(path)),
        ]} />
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <Link href="/">Home</Link><span aria-hidden="true">/</span>
          <Link href="/course#industry-guides">Industry guides</Link><span aria-hidden="true">/</span>
          <span aria-current="page">{title}</span>
        </nav>
        <article>
          <header className={styles.intro}>
            <div>
              <span className={styles.label}>{g.focus}</span>
              <h1>{title}</h1>
              <p>{body.answer}</p>
              <div className={styles.byline}>
                By <Link href="/about">Learn AEO</Link> · <time dateTime={guideDate}>{new Date(guideDate).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" })}</time>
              </div>
            </div>
            <img width="1200" height="630" alt={g.imageAlt} src={guideImage(g.slug)} fetchPriority="high"
              srcSet={`${guideImage(g.slug, true)} 600w, ${guideImage(g.slug)} 1200w`}
              sizes="(min-width: 1200px) 548px, (min-width: 960px) 44vw, 92vw" />
          </header>
          <div className={styles.layout}>
            <aside className={styles.sidebar}>
              <nav aria-label="On this page">
                <h2 className={styles.label}>In this guide</h2>
                <ol>
                  {sections.map(([id, name]) => <li key={id}><a href={`#${id}`}>{name}</a></li>)}
                </ol>
              </nav>
              <Worksheet slug={g.slug} />
            </aside>
            <div className={styles.content}>
              <section id="priorities">
                <h2>{body.problem}</h2>
                <p>{body.diagnosis}</p>
                <table role="table">
                  <caption className="sr-only">{g.focus} · what to verify</caption>
                  <thead role="rowgroup"><tr role="row">{body.columns.map(col => <th role="columnheader" key={col} scope="col">{col}</th>)}</tr></thead>
                  <tbody role="rowgroup">
                    {body.rows.map(([item, value, check]) => (
                      <tr key={item} role="row">
                        <th scope="row" role="rowheader">{item}</th>
                        <td role="cell"><span aria-hidden="true">{body.columns[1]}</span>{value}</td>
                        <td role="cell"><span aria-hidden="true">{body.columns[2]}</span>{check}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
              <section id="example">
                <div className={styles.example}>
                  <span className={styles.label}>Worked example · Fictional scenario</span>
                  <h2>{g.question}</h2>
                  <p>{g.example}</p>
                </div>
                <p>{body.caution}</p>
              </section>
              <section id="checklist">
                <h2>{body.workflow}</h2>
                <ol className={styles.steps}>
                  {steps.map(([name, detail]) => (
                    <li key={name}><h3>{name}</h3><p>{detail}</p></li>
                  ))}
                </ol>
              </section>
              <section id="measure">
                <h2>How do you measure AEO for {g.audience}?</h2>
                <p>{g.measure}</p>
                <p>Replace the sample details with verified facts about your business. Repeat each question in a fresh conversation. Log the platform, date, answer and cited URL for each run.</p>
                <dl className={styles.prompts}>
                  {body.tests.map(([prompt, check]) => (
                    <div key={prompt}><dt>{prompt}</dt><dd>{check}</dd></div>
                  ))}
                </dl>
                <Worksheet slug={g.slug} />
                <h3>How to score the results</h3>
                <p>{body.score}</p>
                <p>One run can miss a source. See <Link href={researchPath}>how often citations repeated across 600 answers</Link> in our analysis of a separate set of health queries.</p>
                <div className={styles.tool}>
                  <h3>Try the {tool.name}</h3>
                  <p>{body.toolTip}</p>
                  <Link className="btn-primary" href={toolPath(tool.slug)}>Open the {tool.name} →</Link>
                </div>
              </section>
              <section id="faq">
                <h2>Common questions about AEO for {g.audience}</h2>
                <FaqList items={body.faq} />
              </section>
              <section id="sources">
                <h2>Sources and further reading</h2>
                <ul>
                  {body.sources.map(([publisher, name, url]) => (
                    <li key={url}><a href={url}>{name}</a> · {publisher}</li>
                  ))}
                  <li><Link href="/blog/what-is-aeo">What is answer engine optimization?</Link> · Learn AEO</li>
                  <li><Link href={"/" + related.slug}>AEO for {related.audience}</Link> · {related.focus}</li>
                </ul>
              </section>
            </div>
          </div>
        </article>
        <section className={styles.practice}>
          <h2>Practice these skills</h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {g.lessons.map(order => {
              const lesson = LESSON_CATALOG[order - 1];
              return (
                <Link key={lesson.id} className="resource-card overflow-hidden rounded-xl border border-blue-100 bg-white" href={lessonPath(lesson.id)}>
                  <LessonDiagram order={order} compact />
                  <span className="block p-5 font-semibold text-sand-100">{lesson.title} →</span>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
