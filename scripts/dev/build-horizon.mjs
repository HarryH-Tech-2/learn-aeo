// Run with node scripts/dev/build-horizon.mjs. The footer only animates the small lights.
import sharp from "sharp";
import { onLand } from "./globe-land.mjs";

let seed = 315;
const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const radius = 2050;
const rim = x => 102 + radius - Math.sqrt(radius ** 2 - (x - 720) ** 2);
let art = "";
function dot(x, y, r, color, opacity) {
  art += `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${r.toFixed(2)}" fill="${color}" fill-opacity="${opacity.toFixed(2)}"/>`;
}

for (let i = 0; i < 640; i++) {
  const x = random() * 1440, y = random() * 450 - 210;
  dot(x, y, .35 + random() ** 4, "#acd6ff", random() * .78 * Math.min(1, (210 + y) / 200));
}

dot(720, radius + 102, radius + 124, "url(#air)", 1);
dot(720, radius + 102, radius, "url(#water)", 1);

// Compress the northern latitudes toward the horizon. Match the hero's Atlantic view.
for (let row = 0; row < 54; row++) {
  const lat = 71 - row * 1.18;
  const step = 4.8 / (10 * Math.cos(lat * Math.PI / 180));
  for (let lon = -117; lon < 62; lon += step) {
    const x = 720 + (lon + 31) * 4.8 / step;
    const y = rim(x) + 3 + row * (.95 + row * .059);
    if (x < 0 || x > 1440 || y > 242) continue;
    const land = onLand(lon + random() - .5, lat + random() - .5);
    dot(x, y, (land ? 1.48 : .78) * Math.min(1, .46 + row / 18),
        land ? "#6ccfff" : "#3d90ff", (land ? .83 : .35) * (.55 + random() * .45));
  }
}

for (let i = 0; i < 180; i++) {
  const x = random() * 1440, y = rim(x) + 8 + random() * 132;
  const dx = random() * 145 - 72, dy = random() * 76 - 38;
  if (y + dy < rim(x + dx) || y > 240) continue;
  art += `<path d="M${x},${y}l${dx},${dy}" stroke="#63bbff" stroke-opacity=".25" stroke-width=".8"/>`;
  if (random() < .2) dot(x, y, 1.5, "#a0eeff", .9);
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="600" viewBox="0 -210 1440 450">
<defs>
<radialGradient id="air">
  <stop offset=".942" stop-color="#76dbff"/>
  <stop offset=".946" stop-color="#247cff" stop-opacity=".85"/>
  <stop offset=".96" stop-color="#1554f2" stop-opacity=".42"/>
  <stop offset="1" stop-color="#123dff" stop-opacity="0"/>
</radialGradient>
<radialGradient id="water">
  <stop offset=".93" stop-color="#041337"/>
  <stop offset=".977" stop-color="#0c337c"/>
  <stop offset=".996" stop-color="#196ae4"/>
  <stop offset=".9993" stop-color="#46cbff"/>
  <stop offset="1" stop-color="#edfdff"/>
</radialGradient>
<radialGradient id="sun">
  <stop stop-color="white"/>
  <stop offset=".08" stop-color="#defaff" stop-opacity=".95"/>
  <stop offset=".38" stop-color="#6ddcff" stop-opacity=".45"/>
  <stop offset="1" stop-color="#246aff" stop-opacity="0"/>
</radialGradient>
</defs>${art}
<ellipse cx="707" cy="102" rx="324" ry="57" fill="url(#sun)"/>
</svg>`;
await sharp(Buffer.from(svg)).webp({ quality: 91 }).toFile("public/hero/horizon.webp");
