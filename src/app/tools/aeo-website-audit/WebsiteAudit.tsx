"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { absoluteUrl } from "@/lib/site";
import { websiteAudit, type AuditPage, type AuditRobots } from "@/lib/website-audit";

async function check<T>(path: string, data: object): Promise<T> {
  const response = await fetch(`/api/tools/${path}`, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data),
  });
  const body = await response.json();
  if (!response.ok) throw new Error(body.error || "The check failed. Try again.");
  return body;
}

const embed = `<fieldset style="max-width:32em;padding:1em;line-height:1.6;border:1px solid #aac1dd;border-radius:12px">
<legend>Is your page ready for AI search?</legend>
<label><input type="checkbox"> Search crawlers can reach this page.</label><br>
<label><input type="checkbox"> The first paragraph answers the question.</label><br>
<label><input type="checkbox"> Important claims have supporting sources.</label><br>
<label><input type="checkbox"> The markup agrees with the visible content.</label>
<p>Review each unchecked item or <a href="${absoluteUrl("/tools/aeo-website-audit")}">run the free Learn AEO audit</a>.</p>
</fieldset>`;

export default function WebsiteAudit() {
  const [result, setResult] = useState<ReturnType<typeof websiteAudit>>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  async function run(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const url = new FormData(event.currentTarget).get("url");
    setBusy(true);
    setResult(undefined);
    setError("");
    try {
      const page = await check<AuditPage>("citability-check", { url });
      const rules = await check<AuditRobots>("ai-crawler-check", { domain: page.url, checkPage: true }).catch(() => null);
      setResult(websiteAudit(page, rules));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Check your connection and retry.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={run} className="bg-[#0b1c3d] rounded-2xl p-6 text-white">
        <label htmlFor="page-audit" className="font-bold text-xl">Public page address</label>
        <div className="mt-3 flex flex-col sm:flex-row gap-3">
          <input className="rounded-lg bg-white text-slate-900 min-w-0 flex-1 px-4 py-3" required id="page-audit" name="url" type="text" inputMode="url" autoCapitalize="none" placeholder="https://example.com/guide" readOnly={busy} />
          <button className="btn-primary" disabled={busy}>{busy ? "Checking…" : "Run free audit"}</button>
        </div>
        <p className="mt-3 text-sm text-blue-100">Use a public address without private tokens or personal data.</p>
      </form>
      {error && <p role="alert" className="text-red-800">{error}</p>}
      {result && (
        <div className="space-y-4">
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-5 text-slate-800">
            <h2 role="status" className="text-2xl font-bold">{result.passed} of {result.checks.length} checks passed</h2>
            <p className="break-all my-2">{result.url}</p>
            {result.truncated && <strong>Partial report. Only the first MB was checked.</strong>}
            <p className="mb-4">{result.note}</p>
            <a className="btn-primary" download="learn-aeo-audit.txt" href={`data:text/plain;charset=utf-8,${encodeURIComponent(result.text)}`}>Download report</a>
          </div>
          {result.checks.map(c => (
            <section key={c.id} className="rounded-lg bg-white border border-slate-200 p-5 text-slate-700 break-words">
              <h3 className="font-semibold text-slate-900">
                <span className={`mr-3 text-xs uppercase ${c.status === "fail" ? "text-red-700" : c.status === "pass" ? "text-teal-700" : "text-amber-800"}`}>
                  {{fail: "Fix", warn: "Review", pass: "Pass"}[c.status]}
                </span>
                {c.label}
              </h3>
              <p className="mt-2">{c.detail}</p>
              {c.fix && <><p className="my-2">{c.fix}</p><Link className="text-blue-700 underline" href={c.path}>{c.lesson}</Link></>}
            </section>
          ))}
        </div>
      )}
      <details className="rounded-xl border border-slate-200 bg-white p-5 text-slate-800">
        <summary className="font-semibold cursor-pointer">Embed the four-question self-assessment</summary>
        <p className="my-4">Paste this HTML into your site for a standalone checklist. It runs without scripts and links here for the automated audit.</p>
        <textarea aria-label="Checklist HTML" readOnly rows={6} className="w-full p-3 mb-3 text-sm font-mono bg-slate-50" value={embed} onFocus={e => e.target.select()} />
        <button className="btn-secondary" onClick={async e => {
          const field = e.currentTarget.parentElement?.querySelector("textarea");
          try { await navigator.clipboard.writeText(embed); setCopied(true); }
          catch { field?.focus(); field?.select(); }
        }}>{copied ? "Copied" : "Copy HTML"}</button>
      </details>
    </div>
  );
}
