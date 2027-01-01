// Uses an explorable the way a person would, with real touch, mouse and key input, and shows what happened.
//   node play.mjs page.html [options] step step ...
// Options:  --width 390  --height 844  --dark  --calm (reduced motion)  --grey (no colours)
// Steps, in order:
//   tap:#end               tap with a finger           touch:#gate:120,0     drag with a finger, in pixels
//   click:#back            click with a mouse          drag:#gate:120,0      drag with a mouse
//   key:Tab*3              press a key, repeated       wait:500              milliseconds
//   focus                  say what has the focus      said                  say what was announced last
//   text:#readout          say what an element shows   tree                  list what a screen reader meets, in order
//   scroll                 say how far the page has scrolled
//   js:<expression>        say a value from the page   shot:name.png         save a picture
// Needs Node 22 or later, and Chrome, Edge or Chromium. Set BROWSER_PATH if it is somewhere unusual.
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { spawn } from "node:child_process";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const fail = why => { console.error("COULD NOT PLAY: " + why); process.exit(2); };
const args = process.argv.slice(2), take = (flag, other) => { const i = args.indexOf(flag); return i < 0 ? other : args.splice(i, 2)[1]; };
const has = flag => { const i = args.indexOf(flag); if (i >= 0) args.splice(i, 1); return i >= 0; };
const width = Number(take("--width", 1100)), height = Number(take("--height", 850)), dark = has("--dark"), calm = has("--calm"), grey = has("--grey");
const [page, ...steps] = args;
if (!page || !(/^https?:/.test(page) || existsSync(page))) fail("give the path of a page first.");
if (typeof WebSocket === "undefined") fail("this needs Node 22 or later.");
const env = process.env, bases = [env.PROGRAMFILES, env["PROGRAMFILES(X86)"], env.LOCALAPPDATA].filter(Boolean);
const browser = [env.BROWSER_PATH, ...bases.flatMap(b => [join(b, "Google/Chrome/Application/chrome.exe"), join(b, "Microsoft/Edge/Application/msedge.exe")]),
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/microsoft-edge", "/snap/bin/chromium"].find(p => p && existsSync(p));
if (!browser) fail("no Chrome, Edge or Chromium found.");

const wait = ms => new Promise(r => setTimeout(r, ms)), dir = mkdtempSync(join(tmpdir(), "explorable-play-"));
const chrome = spawn(browser, ["--headless", "--disable-gpu", "--no-first-run", "--remote-debugging-port=0", `--user-data-dir=${dir}`, "about:blank"], { stdio: "ignore" });
let bad = false;
try {
  const portFile = join(dir, "DevToolsActivePort");
  for (let i = 0; i < 100 && !existsSync(portFile); i++) await wait(100);
  await wait(100);
  const port = readFileSync(portFile, "utf8").split("\n")[0];
  const target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === "page");
  const ws = new WebSocket(target.webSocketDebuggerUrl), waiting = new Map();
  let id = 0;
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) { waiting.get(d.id)(d); waiting.delete(d.id); } };
  const send = (method, params = {}) => new Promise((ok, no) => { waiting.set(++id, d => d.error ? no(Error(d.error.message)) : ok(d.result)); ws.send(JSON.stringify({ id, method, params })); });
  const js = async expression => { const r = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description ?? "script error"); return r.result.value; };

  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: width < 768 });
  await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: dark ? "dark" : "light" }, { name: "prefers-reduced-motion", value: calm ? "reduce" : "no-preference" }] });
  if (grey) await send("Emulation.setEmulatedVisionDeficiency", { type: "achromatopsia" });
  await send("Page.navigate", { url: /^https?:/.test(page) ? page : pathToFileURL(resolve(page)).href });
  await wait(900);

  const centre = async sel => {
    const p = await js(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e || !e.getClientRects().length) return null;
      let r = e.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) { e.scrollIntoView({ block: "center" }); r = e.getBoundingClientRect(); } return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    if (!p) throw Error(`${sel} is not on the screen`);
    return { x: p[0], y: p[1] };
  };
  const mouse = (type, p, buttons) => send("Input.dispatchMouseEvent", { type, ...p, button: "left", buttons, clickCount: 1 });
  const finger = (type, p) => send("Input.dispatchTouchEvent", { type, touchPoints: p ? [p] : [] });
  const keys = { Tab: 9, Enter: 13, Escape: 27, " ": 32, End: 35, Home: 36, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 };
  const move = async (from, dx, dy, one) => { for (let i = 1; i <= 12; i++) { await one({ x: from.x + dx * i / 12, y: from.y + dy * i / 12 }); await wait(25); } };

  const act = {
    async tap(a) { const p = await centre(a); await finger("touchStart", p); await wait(40); await finger("touchEnd"); },
    async click(a) { const p = await centre(a); await mouse("mouseMoved", p, 0); await mouse("mousePressed", p, 1); await mouse("mouseReleased", p, 0); },
    async touch(a) { const [, sel, dx, dy] = a.match(/^(.*):(-?[\d.]+),(-?[\d.]+)$/), p = await centre(sel); await finger("touchStart", p); await move(p, +dx, +dy, q => finger("touchMove", q)); await finger("touchEnd"); },
    async drag(a) { const [, sel, dx, dy] = a.match(/^(.*):(-?[\d.]+),(-?[\d.]+)$/), p = await centre(sel); await mouse("mouseMoved", p, 0); await mouse("mousePressed", p, 1); await move(p, +dx, +dy, q => mouse("mouseMoved", q, 1)); await mouse("mouseReleased", { x: p.x + +dx, y: p.y + +dy }, 0); },
    async key(a) {
      const [, raw, times] = a.match(/^(.+?)(?:\*(\d+))?$/), shift = raw.startsWith("Shift+"), k = raw.replace("Shift+", "").replace("Space", " ");
      const e = { key: k, code: k === " " ? "Space" : k, windowsVirtualKeyCode: keys[k] ?? k.toUpperCase().charCodeAt(0), modifiers: shift ? 8 : 0 };
      for (let i = 0; i < Number(times ?? 1); i++) { await send("Input.dispatchKeyEvent", { type: k === " " || k === "Enter" ? "keyDown" : "rawKeyDown", ...e, ...(k === " " ? { text: " " } : k === "Enter" ? { text: "\r" } : {}) }); await send("Input.dispatchKeyEvent", { type: "keyUp", ...e }); await wait(30); }
    },
    wait: a => wait(Number(a)),
    focus: () => js(`(() => { const e = document.activeElement; if (!e || e === document.body) return "nothing"; const s = getComputedStyle(e); return (e.id ? "#" + e.id : e.localName) + ' "' + (e.getAttribute("aria-label") || e.textContent.trim()).slice(0, 60) + '"' + (s.outlineStyle === "none" ? ", with no outline" : ""); })()`),
    said: () => js(`document.querySelector("[aria-live], [role=status]")?.textContent ?? "nothing announces"`),
    text: a => js(`document.querySelector(${JSON.stringify(a)})?.textContent.trim().replace(/\\s+/g, " ") ?? "not there"`),
    scroll: () => js("Math.round(scrollY)"),
    js,
    async tree() {
      const { nodes } = await send("Accessibility.getFullAXTree");
      const skip = new Set(["none", "generic", "InlineTextBox", "RootWebArea", "ListMarker", "LineBreak"]);
      return "\n" + nodes.filter(n => !n.ignored && !skip.has(n.role?.value) && (n.name?.value || n.value)).map(n =>
        `    ${n.role.value}: ${n.name?.value ?? ""}${n.value ? ` = ${n.value.value}` : ""}${n.properties?.filter(p => ["disabled", "pressed", "valuetext"].includes(p.name) && p.value.value !== "false" && p.value.value !== false).map(p => `, ${p.name} ${p.value.value}`).join("") ?? ""}`).join("\n");
    },
    async shot(a) { const r = await send("Page.captureScreenshot", { format: "png" }); writeFileSync(a, Buffer.from(r.data, "base64")); return "saved"; },
  };
  for (const step of steps) {
    const i = step.indexOf(":"), name = i < 0 ? step : step.slice(0, i), rest = i < 0 ? "" : step.slice(i + 1);
    if (!act[name]) fail(`there is no step called ${name}.`);
    try { const out = await act[name](rest); console.log(out === undefined || name === "wait" ? step : `${step}  ->  ${typeof out === "string" ? out : JSON.stringify(out)}`); }
    catch (e) { bad = true; console.log(`${step}  ->  FAILED: ${e.message}`); }
    await wait(60);
  }
  await send("Browser.close").catch(() => {});
} catch (e) { bad = true; console.error("COULD NOT PLAY: " + e.message); }
finally { chrome.kill(); await wait(300); try { rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {} }
process.exit(bad ? 1 : 0);
