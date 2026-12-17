// Run with node scripts/dev/build-globe.mjs. Render once so the hero needs no client-side 3D.
import sharp from "sharp";
import { onLand } from "./globe-land.mjs";

const rad = Math.PI / 180;
const { sin, cos, hypot } = Math;
let seed = 17;
const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const fixed = n => n.toFixed(2);
const radius = 211;
const tilt = 18 * rad;

function project(lon, lat) {
  const a = (lon + 30) * rad, b = lat * rad;
  const x = sin(a) * cos(b), y = cos(a) * cos(b);
  return [radius * x, radius * (sin(tilt) * y - cos(tilt) * sin(b)), cos(tilt) * y + sin(tilt) * sin(b)];
}

let art = "";
function dot(x, y, r, color, opacity = 1) {
  art += `<circle cx="${fixed(x)}" cy="${fixed(y)}" r="${fixed(r)}" fill="${color}" fill-opacity="${fixed(opacity)}"/>`;
}
function node(x, y, size) {
  dot(x, y, size * 6, "url(#light)");
  dot(x, y, size, "#e2fcff");
}

for (let i = 0; i < 760; i++) {
  const x = random() * 720 - 360, y = random() * 540 - 270;
  dot(x, y, random() ** 3 * 1.25 + 0.3, "#95cbff", Math.max(0, 1 - (x/360) ** 4 - (y/270) ** 4) * random());
}

const orbits = [[329, 91, -22], [289, 124, 32], [269, 185, -42]];
function orbit(front) {
  for (const [w, h, degrees] of orbits) {
    const a = degrees * rad;
    for (let i = 0; i < 180; i++) {
      const t = (i + (front ? 0 : 180)) * rad;
      const x = w * cos(t) * cos(a) - h * sin(t) * sin(a);
      const y = w * cos(t) * sin(a) + h * sin(t) * cos(a);
      const c = 0.6 + 0.4 * cos(t * 4 + a * 3);
      art += `<path d="M${fixed(x)},${fixed(y)} l${fixed(-rad*(w*sin(t)*cos(a)+h*cos(t)*sin(a)))},${fixed(rad*(-w*sin(t)*sin(a)+h*cos(t)*cos(a)))}" stroke="#71c8ff" stroke-width="${front ? 1.35 : 1}" stroke-linecap="round" stroke-opacity="${fixed(c * (front ? 0.88 : 0.66))}"/>`;
      if ((i + degrees) % 52 === 0) node(x, y, random() * 1.5 + 1.7);
    }
  }
}
orbit(false);
dot(0, 0, radius, "url(#sea)");
art += '<g transform="rotate(-12)">';
for (let lat = -89; lat < 90; lat += 1.28) {
  const n = Math.round(280 * cos(lat * rad));
  for (let i = 0; i < n; i++) {
    const lon = i * 360 / n - 180;
    const [x, y, z] = project(lon, lat);
    if (z < 0.04) continue;
    const solid = onLand(lon + 2 * random() - 1, lat + 2 * random() - 1);
    const brightness = (1 - z) * 0.35 + 0.5 * random() + 0.34;
    dot(x, y, (solid ? 1.44 : 0.68) * (0.58 + 0.42 * z), solid ? "#58baff" : "#438fff", brightness * (solid ? 1 : 0.53));
  }
}
for (let i = 0; i < 330; i++) {
  const x = 418 * random() - 209, y = 418 * random() - 209;
  if (hypot(x, y) > 207) continue;
  const dx = 146 * random() - 73, dy = 146 * random() - 73;
  if (hypot(x + dx, y + dy) > 207) continue;
  art += `<path d="M${x},${y} l${dx},${dy}" stroke="#4796ff" stroke-width=".65" stroke-opacity=".35"/>`;
  if (random() < 0.14) node(x, y, random() * 1.75 + 0.8);
}
art += '</g>';
orbit(true);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="1080" viewBox="-360 -270 720 540">
<defs>
<radialGradient id="light">
<stop stop-color="white"/><stop offset=".12" stop-color="#59dbff"/><stop offset=".32" stop-color="#039aff" stop-opacity=".65"/><stop offset="1" stop-color="#005dff" stop-opacity="0"/>
</radialGradient>
<radialGradient id="sea">
<stop stop-color="#071539"/><stop offset=".7" stop-color="#092456"/><stop offset=".93" stop-color="#0c3883"/><stop offset=".992" stop-color="#2067da"/><stop offset="1" stop-color="#79dbff"/>
</radialGradient>
</defs>${art}</svg>`;
await sharp(Buffer.from(svg)).webp({ quality: 88 }).toFile("public/hero/globe.webp");
