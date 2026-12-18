/**
 * Draws the Learn AEO badge set and the certificate template as SVG and renders them with sharp:
 *   public/badges/<name>.webp   one per entry in BADGE_DEFINITIONS (src/lib/gamification.ts), 512 x 512
 *   public/certificate-aeo-v4.webp the certificate background, 2000 x 1414 (A4 landscape ratio)
 *
 * The family: a navy disc with a gold outer ring and a cyan inner ring around a simple geometric
 * emblem. Lesson badges carry their own emblem (lessons 9 to 12 were drawn by hand and are not built here); the audit, streak and milestone badges
 * share the frame with their own marks. Text is a system serif stack (librsvg cannot load web
 * fonts); the certificate's lettering is the brand's Instrument Serif look-alike at print size.
 * The learner's name is drawn on the certificate at runtime (src/lib/certificate.ts), so keep the
 * name line here in step with CERTIFICATE there.
 *
 * Run once, commit the output (file names must change when the art changes: /badges is cached
 * immutably):
 *
 *   node scripts/dev/build-badges.mjs                (badges and certificate)
 *   node scripts/dev/build-badges.mjs --certificate  (certificate only)
 */
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const NAVY = "#04060d";
const NAVY_LIGHT = "#0c1322";
const CYAN = "#6fe3ff";
const GOLD = "#ffc76b";
const SERIF = "'Instrument Serif', Georgia, 'Times New Roman', serif";
const SANS = "Inter, 'Segoe UI', Arial, sans-serif";

const line = (width = 14) =>
  `fill="none" stroke="${CYAN}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"`;
const goldLine = (width = 14) =>
  `fill="none" stroke="${GOLD}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"`;

// ── Emblems, drawn in a 512 box centered on (256, 256), kept inside a radius of about 130 ──

const EMBLEMS = {
  // Lesson 1: an arched gateway with a gold keystone
  "lesson-1": `
    <path d="M166 364 V246 A90 90 0 0 1 346 246 V364" ${line()}/>
    <path d="M206 364 V256 A50 50 0 0 1 306 256 V364" ${line(10)}/>
    <path d="M140 364 H372" ${line()}/>
    <path d="M244 142 H268 L262 172 H250 Z" fill="${GOLD}" stroke="${GOLD}" stroke-width="6" stroke-linejoin="round"/>`,

  // Lesson 2: an anchor
  "lesson-2": `
    <circle cx="256" cy="152" r="22" ${goldLine(12)}/>
    <path d="M256 176 V368" ${line()}/>
    <path d="M204 212 H308" ${line()}/>
    <path d="M160 300 A96 96 0 0 0 352 300" ${line()}/>
    <path d="M140 316 L160 292 L184 310" ${line(12)}/>
    <path d="M372 316 L352 292 L328 310" ${line(12)}/>`,

  // Lesson 3: a pair of quotation marks over a gold line
  "lesson-3": `
    <g fill="${CYAN}">
      <circle cx="206" cy="250" r="36"/>
      <path d="M176 262 C176 206 196 176 238 160 L244 174 C216 188 206 212 210 236 Z"/>
      <circle cx="310" cy="250" r="36"/>
      <path d="M280 262 C280 206 300 176 342 160 L348 174 C320 188 310 212 314 236 Z"/>
    </g>
    <path d="M168 340 H344" ${goldLine()}/>`,

  // Lesson 4: curly brackets around a gold gear
  "lesson-4": `
    <path d="M196 150 C164 150 166 172 166 206 C166 236 160 250 136 256 C160 262 166 276 166 306 C166 340 164 362 196 362" ${line()}/>
    <path d="M316 150 C348 150 346 172 346 206 C346 236 352 250 376 256 C352 262 346 276 346 306 C346 340 348 362 316 362" ${line()}/>
    <g transform="translate(256 256)" fill="${GOLD}">
      ${Array.from({ length: 8 }, (_, i) => `<rect x="-11" y="-62" width="22" height="26" rx="4" transform="rotate(${i * 45})"/>`).join("")}
      <circle r="44"/>
      <circle r="18" fill="${NAVY}"/>
    </g>`,

  // Lesson 5: a colonnade under a gold pediment
  "lesson-5": `
    <path d="M144 196 L256 140 L368 196 Z" fill="${GOLD}" stroke="${GOLD}" stroke-width="10" stroke-linejoin="round"/>
    <path d="M152 216 H360" ${line(12)}/>
    <path d="M180 236 V334 M228 236 V334 M284 236 V334 M332 236 V334" ${line()}/>
    <path d="M144 356 H368" ${line()}/>`,

  // Lesson 6: two flags on poles
  "lesson-6": `
    <path d="M176 372 V140" ${line()}/>
    <path d="M176 150 C206 132 230 172 268 154 V226 C230 244 206 204 176 222 Z" fill="${GOLD}" stroke="${GOLD}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M300 372 V196" ${line()}/>
    <path d="M300 206 C326 190 348 226 380 210 V270 C348 286 326 250 300 266 Z" fill="${CYAN}" stroke="${CYAN}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M140 372 H372" ${line()}/>`,

  // Lesson 7: a telescope on a tripod, looking at a gold star
  "lesson-7": `
    <g transform="rotate(-30 236 250)">
      <rect x="146" y="226" width="196" height="48" rx="12" ${line(12)}/>
      <path d="M342 218 V282" ${line()}/>
      <path d="M146 236 V264" ${line(12)}/>
    </g>
    <path d="M240 278 L190 372 M240 278 L290 372 M240 278 V372" ${line(12)}/>
    <path d="M352 126 L360 148 L382 150 L364 164 L370 186 L352 172 L334 186 L340 164 L322 150 L344 148 Z" fill="${GOLD}"/>`,

  // Lesson 8: a crenellated tower with a gold pennant
  "lesson-8": `
    <path d="M196 368 V206 H210 V182 H234 V206 H246 V182 H266 V206 H278 V182 H302 V206 H316 V368" ${line(12)}/>
    <path d="M236 368 V320 A20 20 0 0 1 276 320 V368" ${line(10)}/>
    <path d="M150 368 H362" ${line()}/>
    <path d="M256 182 V128" ${goldLine(8)}/>
    <path d="M258 128 L300 142 L258 156 Z" fill="${GOLD}"/>`,

  // Perfect audit: a gold tick in a cyan ring, with three small stars
  "perfect-audit": `
    <circle cx="256" cy="266" r="92" ${line()}/>
    <path d="M206 268 L244 306 L312 226" ${goldLine(20)}/>
    ${[[170, 150], [256, 128], [342, 150]].map(([x, y]) => star(x, y, 14)).join("")}`,
};

function star(cx, cy, r) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.45;
    return `${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`;
  });
  return `<polygon points="${pts.join(" ")}" fill="${GOLD}"/>`;
}

// Streaks: a flame with the day count beneath it
function streakEmblem(days) {
  return `
    <path d="M256 128 C286 176 330 196 330 256 C330 302 298 330 256 330 C214 330 182 302 182 256 C182 222 202 200 216 184 C218 214 230 228 244 232 C238 192 240 160 256 128 Z" fill="${GOLD}"/>
    <path d="M256 236 C268 256 290 266 290 290 C290 310 276 322 256 322 C236 322 222 310 222 290 C222 274 232 264 240 256 C242 270 248 276 254 278 C252 262 250 250 256 236 Z" fill="${NAVY}"/>
    <text x="256" y="400" text-anchor="middle" font-family="${SANS}" font-weight="bold" font-size="68" fill="${CYAN}">${days}</text>`;
}

// Milestones: a row of eight bars; filled bars are gold
function barsEmblem(lit, withStar = false) {
  const heights = [70, 110, 90, 140, 100, 124, 80, 106];
  const w = 22;
  const gap = 6;
  const x0 = 256 - (heights.length * w + (heights.length - 1) * gap) / 2;
  const base = 346;
  const bars = heights
    .map((h, i) => {
      const x = x0 + i * (w + gap);
      return i < lit
        ? `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" rx="3" fill="${GOLD}"/>`
        : `<rect x="${x + 3}" y="${base - h + 3}" width="${w - 6}" height="${h - 3}" rx="2" fill="none" stroke="${CYAN}" stroke-width="6"/>`;
    })
    .join("");
  return `${bars}
    <path d="M136 362 H376" ${line(12)}/>
    ${withStar ? star(256, 160, 30) : ""}`;
}

const BADGES = {
  ...EMBLEMS,
  "streak-3-days": streakEmblem(3),
  "streak-7-days": streakEmblem(7),
  "streak-30-days": streakEmblem(30),
  "milestone-first-lesson": barsEmblem(1),
  "milestone-halfway": barsEmblem(4),
  "milestone-all-lessons": barsEmblem(8, true),
};

function badgeSvg(emblem) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <radialGradient id="disc" cx="50%" cy="40%" r="60%">
      <stop offset="0" stop-color="#16294a"/>
      <stop offset="1" stop-color="${NAVY}"/>
    </radialGradient>
  </defs>
  <circle cx="256" cy="256" r="244" fill="url(#disc)"/>
  <circle cx="256" cy="256" r="236" fill="none" stroke="${GOLD}" stroke-width="14"/>
  <circle cx="256" cy="256" r="208" fill="none" stroke="${CYAN}" stroke-width="4" stroke-opacity="0.8"/>
  ${emblem}
</svg>`;
}

await mkdir("public/badges", { recursive: true });
for (const [name, emblem] of process.argv.includes("--certificate") ? [] : Object.entries(BADGES)) {
  const file = `public/badges/${name}.webp`;
  await sharp(Buffer.from(badgeSvg(emblem))).webp({ quality: 90, alphaQuality: 100 }).toFile(file);
  console.log(`${file} 512x512`);
}

const W = 2000;
const H = 1414;
const ink = "#10284a";
const brass = "#966e30";
const paper = "#fffef9";

// Engraved corner lines. Mirror the same curves across the paper.
const corner = Array.from({ length: 41 }, (_, i) =>
  `<path d="M0 ${240 + i * 12} C${160 + 6 * i} 410 ${410 - 4 * i} 60 ${760 - 12 * i} 0"/>`
).join("");

const seal = `<g transform="translate(1000 1150)">
  <circle r="130" fill="url(#foil)"/>
  <circle r="120" fill="${ink}" stroke="${paper}" stroke-width="3"/>
  ${Array.from({ length: 60 }, (_, i) =>
    `<path transform="rotate(${i * 6})" d="M0 -105v-9" stroke="#e7cb91" stroke-width="2"/>`
  ).join("")}
  <circle r="98" fill="none" stroke="#dfba77" stroke-width="2"/>
  <path d="M0 -73Q3 -55 21 -52Q3 -49 0 -31Q-3 -49 -21 -52Q-3 -55 0 -73" fill="#f5d999"/>
  <text y="21" font-family="${SERIF}" font-size="62" fill="${paper}">AEO</text>
  <path d="M-50 41H50M-24 54H24" stroke="#e6bd75" stroke-width="3"/>
</g>`;

const certificate = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" text-anchor="middle" font-family="${SANS}" fill="${ink}">
  <defs>
    <linearGradient id="foil" x2=".85" y2="1">
      <stop stop-color="#996525"/><stop offset=".28" stop-color="#e2bf79"/>
      <stop offset=".54" stop-color="#aa7938"/><stop offset=".78" stop-color="#e6cd92"/><stop offset="1" stop-color="#986b31"/>
    </linearGradient>
    <g id="corner" fill="none" stroke="#356998" stroke-opacity=".15" stroke-width="1.5">${corner}</g>
  </defs>
  <rect width="${W}" height="${H}" fill="${paper}"/>
  <use href="#corner"/><use href="#corner" transform="translate(2000 0) scale(-1 1)"/>
  <use href="#corner" transform="translate(0 1414) scale(1 -1)"/>
  <use href="#corner" transform="translate(2000 1414) scale(-1 -1)"/>
  <rect x="18" y="18" width="1964" height="1378" fill="none" stroke="${ink}" stroke-width="36"/>
  <rect x="60" y="60" width="1880" height="1294" fill="none" stroke="url(#foil)" stroke-width="4"/>
  <path d="M80 136Q136 136 136 80H1864Q1864 136 1920 136V1278Q1864 1278 1864 1334H136Q136 1278 80 1278Z" fill="none" stroke="#be9e61" stroke-width="2"/>
  <g transform="translate(797 155) scale(1.3)">
    <rect width="64" height="64" rx="14" fill="${ink}"/>
    <circle cx="28" cy="28" r="15" fill="none" stroke="white" stroke-width="4"/>
    <path d="M39 39L52 52" stroke="white" stroke-width="6" stroke-linecap="round"/>
    <path d="M28 18Q29 27 38 28Q29 29 28 38Q27 29 18 28Q27 27 28 18" fill="#f4cb83"/>
  </g>
  <text x="900" y="218" text-anchor="start" font-size="60" font-weight="bold">Learn AEO</text>
  <text x="1000" y="405" font-family="${SERIF}" font-size="124">Certificate of Completion</text>
  <path d="M770 478H965M1035 478H1230" stroke="${brass}" stroke-width="3"/>
  <path d="M980 478 1000 465 1020 478 1000 491Z" fill="${brass}"/>
  <text x="1000" y="569" font-size="29" font-weight="bold" letter-spacing="7" fill="${brass}">PRESENTED TO</text>
  <!-- The recipient's baseline is at 710. See src/lib/certificate.ts. -->
  <path d="M350 763H1650" stroke="#c7b387" stroke-width="2"/>
  <text x="1000" y="850" font-size="39" fill="#44556c">for completing all lessons and passing every assessment in</text>
  <text x="1000" y="953" font-family="${SERIF}" font-size="83">Answer Engine Optimization</text>
  ${seal}
  <g font-size="26" font-weight="bold" letter-spacing="5" fill="${brass}">
    <text x="490" y="1124">DATE ISSUED</text>
    <text x="1510" y="1124">VERIFY ONLINE</text>
  </g>
  <path d="M374 1150h232M1394 1150h232" stroke="#c7b387" stroke-width="2"/>
</svg>`;

await sharp(Buffer.from(certificate)).webp({ quality: 96 }).toFile("public/certificate-aeo-v4.webp");
console.log(`public/certificate-aeo-v4.webp ${W}x${H}`);
