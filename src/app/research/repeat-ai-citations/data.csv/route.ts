import { results } from "@/lib/repeat-citations";

export const dynamic = "force-static";

export function GET() {
  const lines = results.map(r => [r.platform, r.variant, r.topic, r.empty, ...r.counts].join(","));
  return new Response(["platform,variant,topic,empty_answers,once,twice,three,four,five", ...lines, ""].join("\r\n"), {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="repeat-citations.csv"' },
  });
}
