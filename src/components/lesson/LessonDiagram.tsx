import DiagramActions from "./DiagramActions";

// Small, self-contained examples shared by the syllabus and the lesson introductions.
const blue = "#2667ed";
const teal = "#078378";
const purple = "#7550d9";
const orange = "#bd5028";
const ink = "#1b3456";

function Sheet({ x, y, width, height }: { x: number; y: number; width: number; height: number }) {
  return (
    <g>
      <rect x={x} y={y + 4} width={width} height={height} rx="8" fill="currentColor" opacity=".09" />
      <rect x={x} y={y} width={width} height={height} rx="8" fill="white" stroke="currentColor" strokeOpacity=".28" />
    </g>
  );
}

function Lines({ x, y, width }: { x: number; y: number; width: number }) {
  return (
    <path d={`M${x} ${y}h${width}m-${width} 9h${width * .72}`} stroke="#c0cee1" strokeWidth="4" strokeLinecap="round" />
  );
}

function Spark({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-23" y="-23" width="46" height="46" rx="13" fill="currentColor" />
      <path d="M-2-14Q0-3 11 1Q0 3-2 15Q-4 3-15 1Q-4-2-2-14M10-15Q11-10 16-9Q11-8 10-3Q9-8 4-9Q9-10 10-15" fill="white" />
    </g>
  );
}

function Connector({ d }: { d: string }) {
  return <path d={d} fill="none" stroke="currentColor" strokeWidth="1.7" strokeDasharray="4 3" opacity=".7" />;
}

function Status({ x, y, ok }: { x: number; y: number; ok: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="10" fill={ok ? teal : orange} />
      <path d={ok ? "m-4 0 3 3 5-6" : "M-3-3 3 3M3-3-3 3"} stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
    </g>
  );
}

function Sources() {
  return (
    <>
      <Connector d="M83 34C123 34 106 75 143 75H83M83 116C123 116 106 75 143 75H225" />
      {[18, 59, 100].map(y => (
        <g key={y}>
          <Sheet x={26} y={y} width={60} height={32} />
          <Lines x={38} y={y+12} width={34} />
        </g>
      ))}
      <Spark x={150} y={75} />
      <Sheet x={213} y={33} width={89} height={84} />
      <text x="226" y="56">Answer</text>
      <Lines x={227} y={69} width={56} />
      <rect x="224" y="89" width="49" height="14" rx="4" fill="#dceaff" />
      <path d="M230 96h37" stroke={blue} strokeWidth="3" strokeLinecap="round" />
      <text x="277" y="101" fill={blue}>[1]</text>
    </>
  );
}

function Crawlers() {
  return (
    <>
      <Connector d="M109 75H134Q145 75 145 62V52Q145 42 158 42H190M134 75Q145 75 145 88V98Q145 108 158 108H190" />
      <Sheet x={18} y={37} width={95} height={76} />
      <g fill="currentColor" transform="translate(65 65)">
        <rect x="-19" y="-13" width="38" height="28" rx="8" />
        <path d="M0-19v7M-22-4V6M22-4V6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <circle cy="-20" r="3" />
        <path d="M-8-2v5M8-2v5" stroke="white" strokeWidth="4" strokeLinecap="round" />
      </g>
      <text x="65" y="100" textAnchor="middle">robots.txt</text>
      {["Search bot", "Training bot"].map((label, i) => (
        <g key={label} transform={`translate(175 ${21 + i * 66})`}>
          <Sheet x={0} y={0} width={136} height={42} />
          <text x="13" y="26">{label}</text>
          <Status x={114} y={21} ok={!i} />
        </g>
      ))}
    </>
  );
}

function Passage() {
  return (
    <>
      <Sheet x={22} y={18} width={164} height={114} />
      <text x="36" y="43">How long does it take?</text>
      <rect x="34" y="52" width="139" height="23" rx="5" fill="#eae2ff" />
      <text x="40" y="68" fill="#6035c3">Delivery takes 3 days.</text>
      <Lines x={38} y={88} width={126} />
      <path d="M38 113h78" stroke={purple} strokeLinecap="round" strokeWidth="4" />
      <Connector d="M178 64h38M124 113h75q9 0 9-9V101h8" />
      <text x="224" y="68" fill={purple}>Answer</text>
      <text x="224" y="105" fill={purple}>Source</text>
    </>
  );
}

function Entity({ external = false }: { external?: boolean }) {
  const labels = external ? ["Reviews", "Articles", "Forums"] : ["Name", "URL", "sameAs"];
  return (
    <>
      <Connector d="M110 75C159 75 144 31 198 31M110 75H198M110 75C159 75 144 119 198 119" />
      <circle cx="76" cy="75" r="48" fill="currentColor" opacity=".12" />
      <circle cx="76" cy="75" r="40" fill="currentColor" />
      <text x="76" y="80" fill="white" textAnchor="middle">{external ? "Brand" : "Entity"}</text>
      {labels.map((label,i) => (
        <g key={label} transform={`translate(185 ${14 + i * 44})`}>
          <Sheet x={0} y={0} width={114} height={34} />
          <circle cx="18" cy="17" r="5" fill="currentColor" />
          <text x="32" y="22">{label}</text>
        </g>
      ))}
    </>
  );
}

function Platforms() {
  return (
    <>
      <Connector d="M164 44v30H62v14M164 74H266v14M164 74v14"/>
      <Sheet x={90} y={11} width={148} height={38} />
      <text x="164" y="35" textAnchor="middle">Same prompt</text>
      {["ChatGPT", "Gemini", "Claude"].map((name,i) => (
        <g key={name} transform={`translate(${17 + i*102} 83)`}>
          <Sheet x={0} y={0} width={90} height={54} />
          <text x="45" y="21" textAnchor="middle">{name}</text>
          <Lines x={14} y={33} width={60-i*8} />
        </g>
      ))}
    </>
  );
}

function Rates() {
  return (
    <>
      <Sheet x={20} y={16} width={288} height={118} />
      <text x="38" y="43">Example · 120 AI answers</text>
      {[["Named", 35, blue], ["Cited", 15, teal]].map(([label, rate, color]) => (
        <g key={label} transform={`translate(38 ${label === "Named" ? 73 : 105})`}>
          <text y="5">{label}</text>
          <rect x="58" y="-7" width="145" height="14" rx="4" fill="#edf2fb" />
          <rect x="58" y="-7" width={1.45 * Number(rate)} height="14" rx="4" fill={String(color)} />
          <text x="216" y="5">{rate}%</text>
        </g>
      ))}
    </>
  );
}

function Roadmap() {
  return (
    <>
      <Sheet x={18} y={16} width={292} height={118} />
      {["Audit","Update","Review"].map((step,i) => (
        <g key={step} transform={`translate(${35 + i * 88} 0)`}>
          <text y="43">Month {i+1}</text>
          <rect y="56" width="80" height="64" rx="5" fill="#f1f5fb" />
          <rect y={56 + i * 18} width="80" height="28" rx="5" fill={[blue, teal, purple][i]} />
          <text x="40" y={75 + i * 18} fill="white" textAnchor="middle">{step}</text>
        </g>
      ))}
    </>
  );
}

function Product() {
  return (
    <>
      <Connector d="M120 75h46" />
      <Sheet x={28} y={16} width={96} height={118} />
      <path d="M50 59h42l6 39H44Z" fill="#dfe9ff" stroke={blue} strokeWidth="2" />
      <path d="M61 66V53a10 10 0 0 1 20 0v13" fill="none" stroke={blue} strokeWidth="3" />
      <text x="76" y="120" textAnchor="middle">$24</text>
      {["Page", "Feed"].map((label,i) => (
        <g key={label} transform={`translate(161 ${24+i*56})`}>
          <Sheet x={0} y={0} width={142} height={46} />
          <text x="13" y="28">{label}</text>
          <text x="66" y="28">$24</text>
          <Status x={120} y={23} ok />
        </g>
      ))}
    </>
  );
}

function Listing() {
  return (
    <>
      <path d="M25 42 73 21l47 18 43-16v85l-43 18-47-18-48 19Z" fill="#c5efe6" stroke={teal} />
      <path d="m44 36 31 71m-49-17 135-43m-65-16 47 83" stroke="white" strokeWidth="6" />
      <path d="M70 58a21 21 0 0 1 42 0q0 12-21 36-21-24-21-36" fill={teal} />
      <circle cx="91" cy="58" r="8" fill="white" />
      <Sheet x={148} y={35} width={158} height={80} />
      <text x="163" y="60">12 Market Street</text>
      <text x="163" y="81" fill={teal}>Open until 6 pm</text>
      <text x="163" y="101" fill="#a66108">★ ★ ★ ★ ☆</text>
    </>
  );
}

function Video() {
  return (
    <>
      <Sheet x={36} y={12} width={256} height={124} />
      <rect x="45" y="21" width="238" height="67" rx="7" fill="#292762" />
      <circle cx="164" cy="54" r="22" fill={purple} />
      <path d="M158 43v22l17-11Z" fill="white" />
      <path d="M48 99h230" stroke="#ced9ee" strokeWidth="5" />
      <path d="M48 99h89" stroke={purple} strokeWidth="5" />
      <circle cx="137" cy="99" r="6" fill={purple} />
      <text x="48" y="122">01:30 · Chapter 2</text>
    </>
  );
}

function Correction() {
  return (
    <>
      <Spark x={55} y={75} />
      <Connector d="M78 75h17q10 0 10-11V46h26M95 75q10 0 10 11v18h26" />
      {["Old listing", "Updated"].map((label,i) => (
        <g key={label} transform={`translate(122 ${24 + i * 58})`}>
          <Sheet x={0} y={0} width={184} height={44} />
          <text x="13" y="27">{label}</text>
          <text x="102" y="27">{i ? "6 pm" : "5 pm"}</text>
          <Status x={161} y={22} ok={!!i} />
        </g>
      ))}
    </>
  );
}

const diagrams = [
  { art: <Sources />, color: blue, caption: "An answer engine can select a passage from several pages and link to the source it used." },
  { art: <Crawlers />, color: teal, caption: "Example policy for a site that allows a search crawler and blocks a separate training crawler." },
  { art: <Passage />, color: purple, caption: "Put the delivery time directly under the question, then link to the policy that supports it." },
  { art: <Entity />, color: purple, caption: "Use a consistent name, URL and sameAs links to identify one organization." },
  { art: <Entity external />, color: blue, caption: "Review sites, articles and forum posts can all describe the same brand. Check which facts they agree on." },
  { art: <Platforms />, color: teal, caption: "Run one prompt on each platform and compare the links in the answers." },
  { art: <Rates />, color: blue, caption: "In this example, 42 of 120 answers name the brand (35%) and 18 link to its site (15%)." },
  { art: <Roadmap />, color: teal, caption: "One possible 90-day plan starts with an audit, schedules changes and checks their impact." },
  { art: <Product />, color: blue, caption: "Keep the price on the product page and in the shopping feed in sync." },
  { art: <Listing />, color: teal, caption: "Check the address and opening hours for each location against your business listings." },
  { art: <Video />, color: purple, caption: "A descriptive chapter title and timestamp help viewers jump to a specific moment." },
  { art: <Correction />, color: orange, caption: "When an answer repeats outdated hours, follow the citation and correct the listing before testing again." },
];

export default function LessonDiagram({ order, compact = false }: { order: number; compact?: boolean }) {
  const diagram = diagrams[order - 1];
  if (!diagram) return null;
  return (
    <figure className={compact ? "lesson-diagram compact-diagram" : "lesson-diagram"} style={{ color: diagram.color }}>
      <svg viewBox="0 0 328 150" fill={ink} fontSize="13" fontWeight="650" aria-hidden="true">
        {diagram.art}
      </svg>
      {compact ? <figcaption className="sr-only">{diagram.caption}</figcaption> : (
        <figcaption>
          <p className="mb-3">{diagram.caption}</p>
          <DiagramActions order={order} />
        </figcaption>
      )}
    </figure>
  );
}
