import { describe, it, expect, vi } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { HEAD_INIT_SCRIPT, LEGACY_THEME_STORAGE_KEY } from "@/lib/theme";

function runScript(opts: { removed?: string[]; onLoad?: (fn: () => void) => void; classes?: Set<string> } = {}) {
  const classes = opts.classes ?? new Set<string>();
  const doc = { documentElement: { classList: { add: (c: string) => classes.add(c), remove: (c: string) => classes.delete(c) } } };
  const win = { addEventListener: (e: string, fn: () => void) => e === "load" && opts.onLoad?.(fn) };
  const ls = { removeItem: (k: string) => opts.removed?.push(k) };
  new Function("window", "localStorage", "document", HEAD_INIT_SCRIPT)(win, ls, doc);
  return classes;
}

describe("light only", () => {
  it("the root layout renders <html> with the light class", () => {
    const layout = readFileSync(join(process.cwd(), "src/app/layout.tsx"), "utf8");
    expect(layout).toMatch(/<html[^>]*className=\{`light /);
  });

  it("the head script never touches the light class, and clears the old saved theme", () => {
    const removed: string[] = [];
    const classes = runScript({ removed, classes: new Set(["light"]) });
    expect(classes.has("light")).toBe(true);
    expect(classes.has("js")).toBe(true);
    expect(LEGACY_THEME_STORAGE_KEY).toBe("aeo_theme");
    expect(removed).toEqual(["aeo_theme"]);
  });
});

describe("decorative animations wait for load (SEO audit 2026-10-30)", () => {
  it("the head script marks the page anim-ready shortly after load", () => {
    vi.useFakeTimers();
    let onLoad: (() => void) | undefined;
    const classes = runScript({ onLoad: (fn) => (onLoad = fn) });
    expect(classes.has("anim-ready")).toBe(false);
    onLoad?.();
    vi.runAllTimers();
    expect(classes.has("anim-ready")).toBe(true);
    vi.useRealTimers();
  });

  it("waits for load and visibility before animating the globe and footer", () => {
    const css = readFileSync(join(process.cwd(), "src/styles/globals.css"), "utf8");
    expect(css).toContain('html.anim-ready [data-orbiting="true"] .globe-spark');
    const globe = readFileSync(join(process.cwd(), "src/components/home/SearchGlobe.tsx"), "utf8");
    expect(globe).toContain('root.contains("anim-ready") ? drift : 0');
    expect(css).toContain('html.anim-ready .footer-horizon[data-moving="true"] .footer-signal');
  });

  it("keeps the page background and headings still", () => {
    const layout = readFileSync(join(process.cwd(), "src/app/layout.tsx"), "utf8");
    const css = readFileSync(join(process.cwd(), "src/styles/globals.css"), "utf8");
    expect(layout).not.toContain("ParticleField");
    expect(css).not.toMatch(/\.(?:grain-overlay::before|text-gradient-gold)\s*\{[^}]*animation\s*:/);
  });
});
