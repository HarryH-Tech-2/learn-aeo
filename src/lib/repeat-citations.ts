import rows from "../../public/research/repeat-citations.json";

export const results = rows;
export const platforms = [
  ["chatgpt", "ChatGPT"], ["google", "Google AI Overviews"], ["perplexity", "Perplexity"],
] as const;

export function summarize(platform?: string) {
  const sample = results.filter(row => !platform || row.platform === platform);
  const counts = Array.from({ length: 5 }, (_, i) => sample.reduce((sum, row) => sum + row.counts[i], 0));
  const total = counts.reduce((sum, count) => sum + count, 0);
  return { counts, total, empty: sample.reduce((sum, row) => sum + row.empty, 0) };
}

export const percentage = (n: number, total: number) => `${(100 * n / total).toFixed(1)}%`;
