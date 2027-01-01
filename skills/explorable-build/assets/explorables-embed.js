/* Puts explorables into a web page. Load this once, anywhere in the page, then write one div per explorable:

     <div data-explorable="for-loop-explorable.html" data-title="Where does the loop stop?"></div>
     <script src="explorables-embed.js" defer></script>

   data-explorable  address of the explorable (required)
   data-title       what it is, for screen readers (required)
   data-theme       light, dark, or auto to follow the reader's device. Leave out to match this page's background
   data-height      height in pixels to reserve before it loads (600 if left out)
   data-events      segment: pass its events to analytics.track, already on your page

   Each explorable runs in its own frame, so its styles and your page's styles cannot affect each other, and the
   frame grows to fit. Every event also fires as "explorable:event" on the div, for any other analytics tool:
     document.addEventListener("explorable:event", e => send(e.detail.name, e.detail.props)); */
(() => {
  const frames = new Map();
  /* Light or dark, judged from the colour actually behind the div. */
  function pageTheme(el) {
    for (; el; el = el.parentElement) {
      const c = getComputedStyle(el).backgroundColor.match(/^rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?/);
      if (c && (c[4] === undefined || c[4] > .5)) return .299 * c[1] + .587 * c[2] + .114 * c[3] < 128 ? "dark" : "light";
    }
    const both = getComputedStyle(document.documentElement).colorScheme.includes("dark");
    return both && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function mount(div) {
    if (div.querySelector(":scope > iframe")) return;
    const { explorable, title, theme, height } = div.dataset;
    if (!title) console.warn("Explorable without data-title:", explorable);
    const url = new URL(explorable, document.baseURI), frame = document.createElement("iframe");
    if (!theme) url.searchParams.set("page", pageTheme(div));      /* a light-only or dark-only explorable stays as it is */
    else if (theme !== "auto") url.searchParams.set("theme", theme);
    url.searchParams.set("fit", "");
    frame.title = title || "Interactive activity";
    frame.setAttribute("sandbox", "allow-scripts");
    frame.style.cssText = `display:block;width:100%;border:0;height:${Number(height) || 600}px`;
    frame.src = url.href;
    div.append(frame);
    frames.set(frame, div);
  }
  addEventListener("message", e => {
    const found = [...frames].find(([frame]) => frame.contentWindow === e.source);
    if (!found || !e.data) return;
    const [frame, div] = found, { explorable, height, name, props } = e.data;
    if (explorable === "height" && height > 0) frame.style.height = Math.min(height, 10000) + "px";
    if (explorable === "event" && typeof name === "string") {
      div.dispatchEvent(new CustomEvent("explorable:event", { bubbles: true, detail: { name, props } }));
      if (div.dataset.events === "segment") window.analytics?.track?.(name, props);
    }
  });
  const all = () => {
    for (const frame of frames.keys()) if (!frame.isConnected) frames.delete(frame);
    document.querySelectorAll("[data-explorable]").forEach(mount);
  };
  /* For pages that add content later: call Explorables.mount() afterwards. */
  window.Explorables = { mount: all };
  document.readyState === "loading" ? addEventListener("DOMContentLoaded", all) : all();
})();
