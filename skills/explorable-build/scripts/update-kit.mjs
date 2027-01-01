// Brings built explorables up to the current starter's kit, leaving each page's own topic, screen and checks alone.
//   node update-kit.mjs page.html [more.html ...]           update these pages
//   node update-kit.mjs --style style.css page.html ...     also replace the house style
//   node update-kit.mjs --list page.html ...                only say which version each page has
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const list = args.includes("--list");
const at = args.indexOf("--style");
const style = at >= 0 ? readFileSync(args[at + 1], "utf8") : null;
const pages = args.filter((a, i) => !a.startsWith("--") && (at < 0 || i !== at + 1));
if (!pages.length) { console.error("Give at least one page."); process.exit(2); }

const block = id => new RegExp(`<(script|style) id="${id}"[^>]*>[\\s\\S]*?</\\1>`);
const starter = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "../assets/starter.html"), "utf8");
const fresh = id => starter.match(block(id))[0];
const version = html => html.match(/<script id="kit" data-version="(\d+)"/)?.[1] ?? "1";

let failed = false;
for (const page of pages) {
  let html = readFileSync(page, "utf8");
  const from = version(html);
  if (list) { console.log(`${page}: version ${from}, current is ${version(starter)}`); continue; }
  if (!block("kit").test(html) || !block("kit-styles").test(html)) {
    console.error(`${page}: no kit blocks found, left alone`); failed = true; continue;
  }
  const replace = id => { html = html.replace(block(id), () => fresh(id)); };
  // Blocks that older pages do not have yet go in where the starter has them.
  const ensure = (id, put) => { if (!block(id).test(html)) html = put(html, fresh(id)); };
  ensure("kit-head", (h, b) => h.replace('<style id="kit-styles">', () => b + '\n<style id="kit-styles">'));
  ensure("events", (h, b) => h.replace(/<script id="kit"[^>]*>/, m => b + "\n\n" + m));
  ensure("house-style", (h, b) => h.replace(block("kit-styles"), m => m + "\n" + b));
  ["kit-head", "kit-styles", "kit"].forEach(replace);
  if (style !== null) html = html.replace(block("house-style"), () => `<style id="house-style">\n${style.trim()}\n</style>`);
  writeFileSync(page, html);
  console.log(`${page}: version ${from} to ${version(html)}. Run its checks and the accessibility scan again.`);
}
process.exit(failed ? 1 : 0);
