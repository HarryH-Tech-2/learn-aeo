import { COOKIE_PREFIX } from "@/lib/site";

/**
 * The site is light only (2026-12-10). <html> is rendered with the `light` class on the server, so there is no
 * theme to pick and nothing to flash. globals.css still holds the old dark values as its base tokens, with the
 * `html.light` rules on top; the homepage hero keeps its dark look on purpose (the `hero-media` utility).
 */

/** Browser-chrome color (the <meta name="theme-color">): the light page background, matching site.webmanifest. */
export const THEME_COLOR = "#f6f8fc";

/** The old toggle's localStorage key: the head script clears it, as nothing reads it any more. */
export const LEGACY_THEME_STORAGE_KEY = `${COOKIE_PREFIX}theme`;

/**
 * Inline <head> script, run before hydration:
 * - `js` lets globals.css hide scroll-reveal content only when scripts run;
 * - `anim-ready` a second after load: globals.css holds the infinite decorative animations still until then, so
 *   their per-frame repaints don't compete with loading and hydration;
 * - removes the old saved theme choice.
 */
export const HEAD_INIT_SCRIPT =
  "(function(){try{var c=document.documentElement.classList;c.add('js');" +
  "window.addEventListener('load',function(){setTimeout(function(){c.add('anim-ready')},1000)});" +
  `localStorage.removeItem('${LEGACY_THEME_STORAGE_KEY}')}catch(e){}})()`;
