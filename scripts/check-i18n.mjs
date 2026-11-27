// Checks every locale dictionary against English. TypeScript already enforces the keys; this catches what the
// type cannot: array lengths, changed ids, and lost {placeholders} or *highlights*.
// Run: npm run check:i18n [-- de]   (Node 22.18+ loads the .ts dictionaries directly)
import { locales } from "../src/i18n/config.ts";

const ID_KEYS = new Set(["id", "portrait", "group", "code"]);
const tokens = (s) => [...s.matchAll(/\{\w+\}/g)].map((m) => m[0]).sort().join(",");
const stars = (s) => (s.match(/\*/g) ?? []).length;

function compare(a, b, path, errors) {
  if (typeof a === "string") {
    if (typeof b !== "string") return errors.push(`${path}: expected text`);
    if (b.trim() === "") errors.push(`${path}: empty`);
    if (tokens(a) !== tokens(b)) errors.push(`${path}: placeholders ${tokens(a) || "none"} ≠ ${tokens(b) || "none"}`);
    if (stars(a) !== stars(b)) errors.push(`${path}: *highlight* markers differ`);
    return;
  }
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) return errors.push(`${path}: expected ${a.length} items`);
    a.forEach((x, i) => compare(x, b[i], `${path}[${i}]`, errors));
    return;
  }
  for (const k of Object.keys(a)) {
    if (!(k in b)) errors.push(`${path}.${k}: missing`);
    else if (ID_KEYS.has(k) && a[k] !== b[k]) errors.push(`${path}.${k}: id must stay "${a[k]}"`);
    else compare(a[k], b[k], `${path}.${k}`, errors);
  }
  for (const k of Object.keys(b)) if (!(k in a)) errors.push(`${path}.${k}: not in English`);
}

const { en } = await import("../src/i18n/dictionaries/en.ts");
let failed = false;
const only = process.argv.slice(2);
for (const lang of only.length ? only : locales.filter((l) => l !== "en")) {
  const errors = [];
  const dict = (await import(`../src/i18n/dictionaries/${lang}.ts`))[lang];
  compare(en, dict, lang, errors);
  console.log(errors.length ? `✗ ${lang}\n  ${errors.join("\n  ")}` : `✓ ${lang}`);
  failed ||= errors.length > 0;
}
process.exit(failed ? 1 : 0);
