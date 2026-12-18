// Coordinates on the 2000 × 1414 template drawn by scripts/dev/build-badges.mjs.
export const CERTIFICATE = {
  src: "/certificate-aeo-v4.webp",
  width: 2000,
  height: 1414,
  nameX: 1000,
  nameY: 710,
  nameSize: 112,
  nameMaxWidth: 1280,
  nameColor: "#193e74",
  nameFont: "Georgia, 'Times New Roman', serif",
  dateX: 490,
  urlX: 1510,
  metaY: 1212,
  metaSize: 34,
  metaMaxWidth: 730,
  metaColor: "#10284a",
  metaFont: "'Segoe UI', Helvetica, Arial, sans-serif",
} as const;

export function fitName(width: number) {
  return CERTIFICATE.nameSize * Math.min(1, CERTIFICATE.nameMaxWidth / width);
}
