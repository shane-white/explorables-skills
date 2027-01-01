// Scans an explorable for accessibility problems and runs its own checks, in an installed Chrome, Edge or Chromium.
//   node scan.mjs page.html            prints a report in Markdown
// Ends with 0 when nothing failed, 1 when something failed, 2 when the scan could not run.
// Needs Node 18 or later. Set BROWSER_PATH if the browser is somewhere unusual. Nothing is sent anywhere.
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const stop = why => { console.error("NOT SCANNED: " + why); process.exit(2); };
const page = process.argv[2] && resolve(process.argv[2]);
if (!page || !existsSync(page)) stop("give the path of an explorable.");

const near = (base, ...rest) => base ? join(base, ...rest) : "";
const browser = [
  process.env.BROWSER_PATH,
  ...[process.env.PROGRAMFILES, process.env["PROGRAMFILES(X86)"], process.env.LOCALAPPDATA].flatMap(b =>
    [near(b, "Google/Chrome/Application/chrome.exe"), near(b, "Microsoft/Edge/Application/msedge.exe")]),
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  ...["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "microsoft-edge"].map(n => "/usr/bin/" + n),
  "/snap/bin/chromium",
].find(p => p && existsSync(p));
if (!browser) stop("no Chrome, Edge or Chromium found. Set BROWSER_PATH to one.");

/* Runs inside the page. Everything it finds goes back to the outer page as a message. */
async function inspect(mode, wide) {
  const found = [], add = (level, where, what) => found.push({ level, where, what });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const send = more => parent.postMessage({ scan: true, mode, found, ...more }, "*");
  try {
    if (mode === "checks") {
      for (let i = 0; i < 600 && !document.getElementById("check-report"); i++) await wait(100);
      return send({ report: document.getElementById("check-report")?.textContent ?? "" });
    }
    await wait(500);
    const all = sel => [...document.querySelectorAll(sel)];
    const visible = el => el.checkVisibility({ visibilityProperty: true }) && el.getClientRects().length > 0;
    const call = el => (el.id ? "#" + el.id : el.tagName.toLowerCase()) + (el.getAttribute("aria-label") || el.textContent.trim() ? ` "${(el.getAttribute("aria-label") || el.textContent.trim()).slice(0, 40)}"` : "");
    const scenes = [["opening view", null], ...Object.entries(typeof SCENES === "object" && SCENES ? SCENES : {})];

    for (const [scene, go] of scenes) {
      if (go) { await go(); await wait(1200); }
      for (const a of document.getAnimations()) { try { a.finish(); } catch { a.cancel(); } }   // colours part way through a fade mean nothing
      const result = await axe.run(document, {
        iframes: false, resultTypes: ["violations", "incomplete"],
        runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"], rules: { "target-size": { enabled: true } },
      });
      const list = r => r.nodes.slice(0, 4).map(n => n.target.join(" ")).join(", ") + (r.nodes.length > 4 ? ` and ${r.nodes.length - 4} more` : "");
      for (const v of result.violations) add("fail", scene, `${v.help} (${v.id}): ${list(v)}`);
      for (const v of result.incomplete) add("person", scene, `${v.help} (${v.id}): the scanner could not decide, for example at ${v.nodes[0].target.join(" ")}`);

      const over = document.documentElement.scrollWidth - innerWidth;
      if (over > 1) add("fail", scene, `The page scrolls sideways by ${over} pixels at ${wide} pixels wide`);
      for (const el of all("button, a[href], input, select, [role=slider], [tabindex='0']").filter(visible)) {
        const r = el.getBoundingClientRect();
        if (Math.min(r.width, r.height) < 43.5) add("note", scene, `${call(el)} is ${Math.round(r.width)} by ${Math.round(r.height)} pixels. 44 is easier to tap`);
      }
      const small = all("svg text").filter(visible).map(t => parseFloat(getComputedStyle(t).fontSize) * (t.getScreenCTM()?.a ?? 1)).filter(s => s < 12);
      if (small.length) add("note", scene, `${small.length} labels in the drawing are under 12 pixels tall, the smallest ${Math.min(...small).toFixed(1)}`);
    }

    /* The colours used for ideas, since automatic rules do not look inside drawings. */
    const css = getComputedStyle(document.documentElement), pen = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    const light = name => {
      const v = css.getPropertyValue(name).trim();
      if (!v || !CSS.supports("color", v)) return null;
      pen.clearRect(0, 0, 1, 1); pen.fillStyle = v; pen.fillRect(0, 0, 1, 1);
      const [r, g, b] = [...pen.getImageData(0, 0, 1, 1).data].map(c => (c /= 255) <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4);
      return .2126 * r + .7152 * g + .0722 * b;
    };
    const ratio = (x, y) => (Math.max(x, y) + .05) / (Math.min(x, y) + .05);
    const bg = light("--bg");
    if (bg === null) add("note", "colours", "No --bg colour to compare with");
    else for (const name of ["--ink", "--soft", "--focus", ..."abcdefgh".split("").map(l => "--" + l)]) {
      const c = light(name); if (c === null) continue;
      const k = ratio(c, bg), words = name === "--ink" || name === "--soft";
      if (k < (words ? 4.5 : 3)) add("fail", "colours", `${name} has contrast ${k.toFixed(2)} against the background and needs ${words ? 4.5 : 3}`);
      else if (k < 4.5 && name !== "--focus") add("note", "colours", `${name} has contrast ${k.toFixed(2)}. Fine for shapes, too low for text, which needs 4.5`);
    }

    if (mode === "light") {
      for (const el of all("button, a[href], input, select, [tabindex='0']").filter(e => visible(e) && !e.disabled)) {
        el.focus({ focusVisible: true });
        const s = getComputedStyle(el);
        if (document.activeElement === el && (s.outlineStyle === "none" || parseFloat(s.outlineWidth) === 0) && s.boxShadow === "none")
          add("fail", "keyboard", `${call(el)} shows no outline when focused`);
      }
      /* Every slider must answer to keys, and to taps or clicks without dragging. */
      for (const el of all("[role=slider]").filter(visible)) {
        const value = () => el.getAttribute("aria-valuenow") + el.getAttribute("aria-valuetext"), key = k => el.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true }));
        const moves = async (...ways) => { for (const way of ways) { const v = value(); way(); await wait(60); if (value() !== v) return true; } return false; };
        const name = call(el);
        if (el.tabIndex < 0) add("fail", "keyboard", `${name} cannot be reached with Tab`);
        if (!await moves(() => key("ArrowRight"), () => key("ArrowLeft"))) add("fail", "keyboard", `${name} does not change with the arrow keys`);
        const other = (el.dataset.tap || "").split(/\s+/).filter(Boolean);
        if (other.length) { for (const id of other) if (!document.getElementById(id)) add("fail", "tapping", `${name} says to tap #${id} instead, which does not exist`); continue; }
        const tap = () => { for (const [T, type] of [[PointerEvent, "pointerdown"], [PointerEvent, "pointerup"], [MouseEvent, "click"]]) el.dispatchEvent(new T(type, { bubbles: true, cancelable: true, pointerId: 1, button: 0, buttons: type === "pointerdown" ? 1 : 0 })); };
        const buttons = () => el.nextElementSibling?.matches(".steps") ? [...el.nextElementSibling.querySelectorAll("button")] : [];
        tap(); await wait(60);
        if (!buttons().length) add("fail", "tapping", `${name} can be dragged but not changed by tapping. Use the kit's scrubber, or name the buttons that do the same in data-tap`);
        else if (!await moves(() => buttons()[1]?.click(), () => buttons()[0]?.click())) add("fail", "tapping", `${name}: the less and more buttons do nothing`);
        document.body.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
      }
      for (const el of all(".grab:not([role=slider])").filter(visible)) {
        const other = (el.dataset.tap || "").split(/\s+/).filter(Boolean);
        if (!other.length) add("fail", "tapping", `${call(el)} can be dragged, and does not say in data-tap which control does the same by tapping`);
        for (const id of other) if (!document.getElementById(id)) add("fail", "tapping", `${call(el)} says to tap #${id} instead, which does not exist`);
      }
      if (!document.querySelector("[aria-live], [role=status]")) add("fail", "screen reader", "Nothing announces changes to a screen reader");
      if (scenes.length === 1) add("note", "coverage", "The page lists no SCENES, so only the opening view was scanned");
    }
    send({ scenes: scenes.map(s => s[0]) });
  } catch (e) { add("broken", "scan", e.message); send({}); }
}

const html = readFileSync(page, "utf8");
const axe = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "../assets/axe.min.js"), "utf8").replace(/<\/script/gi, "<\\/script");
const work = mkdtempSync(join(tmpdir(), "explorable-scan-"));
const runs = [["light", 1100, "?theme=light"], ["dark", 1100, "?theme=dark"], ["narrow", 320, "?theme=light"], ["checks", 1100, "#check"]];
try {
  const probe = `<script>${axe}</script><script>{const q=window.name.split(" ");(${inspect})(q[0],Number(q[1]));}</script>`;
  const cut = html.lastIndexOf("</body>");
  let copy = cut < 0 ? html + probe : html.slice(0, cut) + probe + html.slice(cut);
  copy = copy.replace(/<head>/i, m => `${m}<base href="${pathToFileURL(dirname(page) + "/").href}">`);
  writeFileSync(join(work, "page.html"), copy);
  writeFileSync(join(work, "outer.html"), `<!doctype html><meta charset="utf-8"><body><script>
    const runs = ${JSON.stringify(runs)}, results = [];
    addEventListener("message", e => { if (e.data?.scan) { results.push(e.data); next(); } });
    function next() {
      document.querySelector("iframe")?.remove();
      const r = runs.shift();
      if (!r) { const p = document.createElement("pre"); p.id = "scan"; p.textContent = encodeURIComponent(JSON.stringify(results)); document.body.append(p); return; }
      const f = document.createElement("iframe");
      f.name = r[0] + " " + r[1]; f.style.cssText = "border:0;height:900px;width:" + r[1] + "px"; f.src = "page.html" + r[2];
      document.body.append(f);
    }
    next();
  </script>`);
  const ran = spawnSync(browser, ["--headless", "--disable-gpu", "--no-first-run", `--user-data-dir=${join(work, "profile")}`,
    "--window-size=1200,1000", "--virtual-time-budget=180000", "--dump-dom", pathToFileURL(join(work, "outer.html")).href],
    { encoding: "utf8", maxBuffer: 1 << 28, timeout: 180000 });
  const raw = ran.stdout?.match(/<pre id="scan">([^<]*)<\/pre>/)?.[1];
  if (!raw) stop("the browser gave no result. " + (ran.error?.message ?? "The page may have stopped with a script error."));
  const results = JSON.parse(decodeURIComponent(raw));

  const merged = new Map(), names = { light: "light", dark: "dark", narrow: "320 pixels wide" };
  for (const r of results) for (const f of r.found) {
    const k = f.level + (f.level === "person" ? f.what.split(": the scanner")[0] : f.what), m = merged.get(k) ?? { ...f, in: new Set() };
    m.in.add(`${names[r.mode] ?? r.mode}, ${f.where}`); merged.set(k, m);
  }
  const of = level => [...merged.values()].filter(f => f.level === level);
  const report = results.find(r => r.mode === "checks")?.report ?? "";
  const checksOk = report.startsWith("CHECKS PASSED");
  const broken = of("broken"), fails = of("fail");
  const outside = [...new Set([...html.matchAll(/(?:src|href)\s*=\s*["']?(https?:[^"'\s>]+)|@import[^;]+|url\(["']?(https?:[^"')]+)|\b(fetch\(|XMLHttpRequest|sendBeacon|WebSocket\()/g)].map(m => m[1] ?? m[2] ?? m[3] ?? m[0]))];
  const ok = !broken.length && !fails.length && checksOk;

  const section = (title, items, none) => `### ${title}\n\n${items.length ? items.map(f => `- ${f.what}\n  *Seen in: ${[...f.in].join("; ")}*`).join("\n") : none}\n`;
  console.log([
    `## Scan: ${ok ? "PASSED" : "FAILED"}`, "",
    `- Page's own checks: ${report ? report.split("\n")[0] : "no report. The page has no checks, or stopped before they finished"}`,
    `- Accessibility: ${fails.length} problem${fails.length === 1 ? "" : "s"}, ${of("person").length} to look at by eye`,
    `- Looked at: ${(results.find(r => r.scenes)?.scenes ?? []).join(", ") || "nothing"}; in light, dark and at 320 pixels wide`,
    `- Kit version: ${html.match(/<script id="kit" data-version="(\d+)"/)?.[1] ?? "1, or not built from the starter"}`,
    `- Loads or sends over the network: ${outside.length ? outside.join(", ") : "nothing found"}`,
    `- Scanner: axe-core ${axe.match(/axe v([\d.]+)/)?.[1] ?? ""}, WCAG 2.2 A and AA rules, plus checks for dragging, keys and colours`, "",
    ...(broken.length ? [section("The scan itself broke", broken, "")] : []),
    section("Problems", fails, "None."),
    section("For a person to look at", of("person"), "None."),
    section("Worth improving", of("note"), "None."),
    ...(checksOk ? [] : ["### Checks that failed", "", report.split("\n").filter(l => l.startsWith("FAIL")).map(l => "- " + l).join("\n") || "No report.", ""]),
  ].join("\n"));
  process.exitCode = ok ? 0 : broken.length ? 2 : 1;
} finally { try { rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {} }
