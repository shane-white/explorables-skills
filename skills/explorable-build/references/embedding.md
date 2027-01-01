# Look, embedding and events

What to do with each part of `explorables/profile.md`.

## Look

Paste `explorables/style.css` into the page's `house-style` block. Use its names (`--bg`, `--ink`, `--soft`, `--a` to `--c`, `--font`, `--mono`, `--round`) for everything you draw, and write any extra dark values under `:root[data-theme="dark"]`.

For light only or dark only, set it on the first tag: `<html lang="en" data-default-theme="light">`. Leave it off to follow the reader's device. `?theme=dark` on the address overrides both, which is handy for looking.

## Embedding

Copy [../assets/explorables-embed.js](../assets/explorables-embed.js) into the project's `explorables` folder, or beside the explorable if there is none. Once per project is enough. Give the designer this to paste, filled in:

```html
<div data-explorable="for-loop-explorable.html" data-title="Where does the loop stop?" data-events="segment"></div>
<script src="explorables-embed.js" defer></script>
```

- The script is needed once per page, however many explorables it holds. Both addresses are relative to the page, so use full addresses if the files live elsewhere.
- Leave out `data-events` unless the profile names Segment.
- The explorable matches the background behind the `div` when the page loads, unless it was built light only or dark only. Add `data-theme="light"`, `"dark"`, or `"auto"` (the reader's device) to choose. If the page has its own light and dark switch, choose one.
- It makes a frame inside the `div`, so the page's styles and the explorable's cannot break each other. The frame grows and shrinks to fit.
- On a page that adds content after loading, such as a single-page app, call `Explorables.mount()` afterwards.

Where the site removes scripts, use a plain frame. It cannot resize itself, so set the height to the tallest the explorable gets at the width of the page. It cannot match the page either, so add `?theme=light` to the address if the site is always light:

```html
<iframe src="for-loop-explorable.html" title="Where does the loop stop?" style="width:100%;height:640px;border:0"></iframe>
```

Inside a frame, avoid anything measured against the window's height (`vh`), since the frame's height depends on the content. Browser storage is not available.

Test it in a small page with text above and below, at a wide and a phone width, and confirm the text below moves when the explorable grows. Open it through a local web server if the browser refuses to load it from a file.

## Events

If the profile says to send none, leave `EVENTS` as `null`.

Otherwise turn the profile's table into the `events` block. Each line is a moment and the name to send for it. Moments left out send nothing.

```js
const EVENTS = {
  started: "Explorable Started",
  changed: "Explorable Control Changed",
  emptyResult: "Explorable Empty Result Seen",
  props: { explorable: "for-loop" },           // sent with every event
};
```

When the profile uses different property names, give a function:

```js
  changed: { name: "control_changed", props: p => ({ explorable_id: p.explorable, control_name: p.control, new_value: p.value }) },
```

`opened`, `started` and `pressed` are reported by the kit. So is `changed` for every `scrubber`, and for ordinary inputs that have an `id`. Report the rest yourself:

- **A drag you wrote with `onDrag`:** in `end`, if the value is different, `track("changed", { control, value, how: "drag" })`.
- **A moment from the profile or brief:** call `track("emptyResult", { settings })` from `settled`, once, with a flag in the state if it should only count the first time. `settled` can run again for the same settings, such as after something unlocks, so without a flag one moment may be reported twice.

Never pass anything the learner typed.

Every event also fires in the page itself as `explorable:event`, so a check can listen for it. Add a check for each event named in the profile: do the thing, then compare the name and properties with the profile's table. `changed` waits 0.4 seconds after a key or tap, so start the check with `await user.pause()` to let the last check's events pass, and pause again before comparing.
