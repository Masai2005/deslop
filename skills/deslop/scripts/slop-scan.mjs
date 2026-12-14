#!/usr/bin/env node
// slop-scan: finds the mechanical AI-slop tells in a UI codebase.
// Usage: node slop-scan.mjs [path ...] [--json] [--strict]
//   --json    machine-readable output
//   --md      markdown table for a report (references/report.md)
//   --strict  exit 1 when any file has 3+ distinct tells (for CI)
// No dependencies. Judgment calls (hierarchy, copy quality) still need a human or agent read.

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, extname, relative } from "node:path";

const EXTS = new Set([
  ".html", ".htm", ".css", ".scss", ".js", ".jsx", ".ts", ".tsx", ".vue", ".svelte",
  ".astro", ".mdx", ".dart", ".swift", ".kt", ".php", ".erb", ".liquid",
]);
const SKIP_DIRS = new Set(["node_modules", ".git", "dist", "build", ".next", ".nuxt", "out", "coverage", "Pods", ".expo", "vendor"]);

// Spacing values that are off the 4 px grid (3, 5, 6, 7, 9, 10, 11, 13 ... 99); 1 and 2 are allowed for hairlines.
const OFF4 = Array.from({ length: 97 }, (_, i) => i + 3).filter((n) => n % 4).join("|");

// Each tell: id, what it is, regex, the fix. Keep regexes specific; false positives erode trust.
const TELLS = [
  { id: "ai-gradient", what: "Indigo/violet/purple→pink gradient", re: /(from-(indigo|violet|purple|fuchsia)-\d{3}[^"'`]*to-(violet|purple|pink|fuchsia|indigo)-\d{3})|linear-gradient\([^)]*(#6366f1|#8b5cf6|#7c3aed|#a855f7|#ec4899|#4f46e5|#9333ea)[^)]*\)|colors=\{\[[^\]]*(#6366f1|#8b5cf6|#7c3aed|#a855f7|#ec4899|#4f46e5|#9333ea)/i, fix: "Colours from the product's world + one accent" },
  { id: "default-ai-palette", what: "Tailwind indigo/violet as brand colour", re: /\b(bg|text|border|ring)-(indigo|violet)-(500|600|700)\b|#6366f1|#4f46e5|#8b5cf6/i, fix: "Choose a palette (references/type-and-color.md)" },
  { id: "default-font", what: "AI-default typeface", re: /font-family[^;{}]*\b(Inter|Geist|Space Grotesk|Bricolage Grotesque|Instrument Sans|Instrument Serif|Fraunces|Playfair Display|Space Mono|JetBrains Mono)\b|family=(Inter|Geist|Space\+Grotesk|Bricolage\+Grotesque|Instrument\+Serif|Instrument\+Sans|Fraunces|Playfair\+Display)\b|fontFamily:\s*["'](Inter|Geist|Space Grotesk|Instrument Serif|Fraunces|Playfair Display)/i, fix: "Pick a typeface for the brand" },
  { id: "glow-blob", what: "Blurred glow blob behind content", re: /blur-(2xl|3xl)\b[^"'`]*\b(bg-|from-)|filter:\s*blur\((4\d|[5-9]\d|\d{3})px\)/i, fix: "Real image or a flat, considered background" },
  { id: "glass", what: "Glassmorphism", re: /backdrop-blur|backdrop-filter:\s*blur|BlurView/i, fix: "Solid surface unless glass has a reason" },
  { id: "pulse-dot", what: "Pulsing status dot", re: /animate-(pulse|ping)\b[^"'`]*(rounded-full|bg-(green|emerald|lime))|(rounded-full|bg-(green|emerald))[^"'`]*animate-(pulse|ping)\b/i, fix: "Show status only when real" },
  { id: "sparkle", what: "Sparkle icon / emoji", re: /✨|\bSparkles?\b(Icon)?|lucide-sparkles?|auto_awesome/, fix: "Say what it does; no sparkle" },
  { id: "emoji-copy", what: "Emoji in UI copy", re: />[^<{]*\p{Extended_Pictographic}[^<]*</u, fix: "Plain, specific copy; a real icon set instead of emoji icons" },
  { id: "arrow-button", what: "Arrow glyph in button label", re: /<(button|a)\b[^>]*>[^<]*(→|->|&rarr;)\s*<\/(button|a)>|(ArrowRight|ChevronRight)Icon?\b/, fix: "Arrow only on links that navigate" },
  { id: "eyebrow", what: "All-caps tracked eyebrow label", re: /\buppercase\b[^"'`]*\btracking-(wider|widest|\[0\.\d+em\])|text-transform:\s*uppercase;[^}]*letter-spacing/i, fix: "Remove unless it carries information" },
  { id: "pill-badge", what: "Pill/badge above headline", re: /rounded-full[^"'`]*\b(px-3|px-4)\b[^"'`]*\b(text-xs|text-sm)\b[^>]*>[^<]*(New|Now|Introducing|Beta|AI|✨)/i, fix: "Let the headline open the page" },
  { id: "left-border", what: "Coloured left-border callout", re: /\bborder-l-(2|4|8)\b[^"'`]*\bborder-(blue|indigo|violet|purple|green|amber|yellow|red|sky)-|border-left:\s*[3-6]px\s+solid\s+(#|rgb|var|[a-z])/i, fix: "Plain text or a full tinted block" },
  { id: "scroll-reveal", what: "Fade/slide-in on scroll", re: /\b(AOS|data-aos|whileInView|IntersectionObserver[\s\S]{0,200}(fade|opacity|translate)|ScrollTrigger[\s\S]{0,120}(opacity|from\())/, fix: "Content present on arrival; animate on interaction" },
  { id: "load-fade-up", what: "Fade-up entrance on page load", re: /@keyframes\s+(fade-?up|fade-?in-?up|slide-?up)|animate-(fade-?up|fade-?in-?up)|\b(fadeInUp|FadeInUp|FadeInDown)\b/i, fix: "Content present on arrival" },
  { id: "hover-lift", what: "Big hover lift on cards/buttons", re: /:hover[^{]*\{[^}]*translateY\(-([3-9]|\d{2})px\)|hover:-translate-y-(1\.5|[2-9])\b/i, fix: "Subtle: scale 1.02 / 1–2px, ~150ms, only for pointer devices" },
  { id: "marquee", what: "Endless marquee", re: /<marquee|animate-(marquee|scroll|infinite-scroll)\b|@keyframes\s+(marquee|scroll-x|infinite-scroll)/i, fix: "Static row of real logos or one quote" },
  { id: "italic-word", what: "One italic word inside a headline", re: /<h[12][^>]*>[^<]*<(em|i)\b[^>]*>[^<]{1,20}<\/(em|i)>/i, fix: "Emphasis by size/weight, or rewrite" },
  { id: "section-number", what: "01/02/03 section markers", re: />\s*0[1-9]\s*(\/|—|–|\.)?\s*</, fix: "Number only real sequential steps" },
  { id: "slop-words", what: "AI-favourite copy words", re: />[^<]*\b(seamless(ly)?|effortless(ly)?|elevate|unlock|supercharge|revolutioni[sz]e|game[- ]chang|quiet(ly)? (powerful|confident)|built for the real)\b[^<]*</i, fix: "Concrete verbs and nouns from the product" },
  { id: "not-x-but-y", what: "'Not X, it's Y' copy", re: />[^<]*\b(not just|isn't just|it's not)\b[^<]*(—|-|,)\s*(it's|it is)\b[^<]*</i, fix: "Say what it is" },
  { id: "fake-stat", what: "Round invented-looking stat", re: />\s*(10x|100x|99\.9+%|\d{2,3}(,000|k)\+)\s*</i, fix: "Real number with a source, or remove" },
  { id: "welcome-back", what: "Generic auth greeting", re: /Welcome back!?|Get started today|Join thousands of/i, fix: "Specific title from the product" },
  { id: "huge-hover", what: "Oversized hover scale", re: /hover:scale-(105|110|125)\b|:hover[^{]*\{[^}]*scale\(1\.(0[5-9]|[1-9])/i, fix: "scale 1.02 over ~150ms" },
  { id: "scale-zero", what: "Entrance from scale 0", re: /initial=\{\{[^}]*scale:\s*0[,\s}]|from\s*\{[^}]*scale\(0\)/i, fix: "Start at scale 0.95–0.97 with opacity 0" },
  { id: "ease-in", what: "ease-in on UI transition", re: /(transition|animation)[^;{}]*\bease-in\b(?!-out)|ease:\s*["']easeIn["']/i, fix: "ease-out to enter, ease-in-out to move" },
  { id: "vh-100", what: "100vh (breaks on mobile Safari)", re: /\b100vh\b|\bh-screen\b|min-h-screen\b/, fix: "Use 100svh / h-svh for full-screen sections (100dvh only for app shells)" },
  { id: "default-title", what: "Leftover framework page title", re: /<title>\s*(Create Next App|Vite \+ (React|Vue|Svelte|TS)|React App|Svelte ?Kit App|Nuxt App)\s*<\/title>|title:\s*["'](Create Next App|Vite \+ React)["']/i, fix: "Real title, description and OG image" },
  { id: "alert-success", what: "Success shown with alert()/Alert", re: /\balert\(\s*["'`][^"'`]*(success|saved|done|thank|created|welcome)|Alert\.alert\([^)]{0,40}?(success|saved|done|thank|created|welcome)/i, fix: "A success screen showing what was made + next action (peak-end)" },
  { id: "are-you-sure", what: "'Are you sure?' confirmation", re: /Are you sure\b/i, fix: "Title names the action (\"Delete folder?\"), one-line consequence, buttons \"Cancel\" / \"Delete\"" },
  { id: "off-grid-spacing", what: "Spacing off the 4 px grid", re: new RegExp(`(?:\\b(?:padding|margin|gap|row-gap|column-gap)(?:-[a-z]+)?:\\s*(?:[^;{}]*\\s)?(?:${OFF4})px\\b)|(?:\\b(?:padding|margin|gap|rowGap|columnGap)(?:Top|Bottom|Left|Right|Horizontal|Vertical)?:\\s*(?:${OFF4})\\s*[,}])|(?:\\b-?(?:p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|gap-x|gap-y)-\\[(?:${OFF4})px\\])`), fix: "Use the 4 px scale: 4, 8, 12, 16, 20, 24, 32 (references/design-system.md)" },
  { id: "no-focus", what: "Focus outline removed", re: /(:focus(?![-\w])|^\s*\*)[^{}]*\{[^}]*outline:\s*(none|0)\s*[;}](?![^}]*box-shadow)|\bfocus:outline-none\b(?![^"'`]*focus(-visible)?:ring)/i, fix: "Keep a visible :focus-visible ring" },
];

const args = process.argv.slice(2);
const json = args.includes("--json");
const md = args.includes("--md");
const strict = args.includes("--strict");
const roots = args.filter((a) => !a.startsWith("--"));
if (roots.length === 0) roots.push(".");

function walk(p, out) {
  let st;
  try { st = statSync(p); } catch { return; }
  if (st.isDirectory()) {
    for (const name of readdirSync(p)) {
      if (SKIP_DIRS.has(name) || name.startsWith(".")) continue;
      walk(join(p, name), out);
    }
  } else if (EXTS.has(extname(p).toLowerCase()) && st.size < 2_000_000) {
    out.push(p);
  }
}

const files = [];
for (const r of roots) walk(r, files);

const results = [];
for (const file of files) {
  const text = readFileSync(file, "utf8");
  const lines = text.split("\n");
  const hits = [];
  for (const t of TELLS) {
    const lineHits = [];
    lines.forEach((line, i) => { if (t.re.test(line)) lineHits.push(i + 1); });
    // multi-line patterns (scroll-reveal) can span lines; fall back to whole-file test
    if (lineHits.length === 0 && t.re.test(text) && t.id === "scroll-reveal") lineHits.push(0);
    if (lineHits.length) hits.push({ id: t.id, what: t.what, fix: t.fix, lines: lineHits.slice(0, 5) });
  }
  const rel = relative(process.cwd(), file);
  if (hits.length) results.push({ file: rel && !rel.startsWith("..") ? rel : file, distinct: hits.length, hits });
}

results.sort((a, b) => b.distinct - a.distinct);
const stacked = results.filter((r) => r.distinct >= 3);

if (json) {
  console.log(JSON.stringify({ scanned: files.length, flagged: results.length, stacked: stacked.length, results }, null, 2));
} else if (md) {
  const cell = (x) => String(x).replace(/\|/g, "\\|");
  console.log(`**slop-scan:** ${files.length} files scanned, ${results.length} with tells, ${stacked.length} with 3+ distinct tells (reads as AI).\n`);
  if (!results.length) {
    console.log("No mechanical tells found. Hierarchy, copy, imagery and flow still need a read by eye.");
  } else {
    console.log("| File | Lines | Tell | Fix |\n|---|---|---|---|");
    for (const r of results) {
      for (const h of r.hits) {
        const where = h.lines[0] === 0 ? "multi-line" : h.lines.join(", ");
        console.log(`| \`${cell(r.file)}\`${r.distinct >= 3 ? " **(3+)**" : ""} | ${where} | ${cell(h.what)} (\`${h.id}\`) | ${cell(h.fix)} |`);
      }
    }
  }
} else {
  console.log(`slop-scan: ${files.length} files scanned, ${results.length} with tells, ${stacked.length} with 3+ (stacked = reads as AI)\n`);
  for (const r of results) {
    const tag = r.distinct >= 3 ? "STACKED" : "ok-ish ";
    console.log(`${tag} ${r.file}  (${r.distinct} distinct)`);
    for (const h of r.hits) {
      const where = h.lines[0] === 0 ? "multi-line" : `L${h.lines.join(",")}`;
      console.log(`   - ${h.what} [${h.id}] ${where}\n       fix: ${h.fix}`);
    }
  }
  if (!results.length) console.log("No mechanical tells found. Still review hierarchy, copy and imagery by eye.");
}

process.exit(strict && stacked.length ? 1 : 0);
