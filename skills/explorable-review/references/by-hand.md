# Scanning without Node

If you have a browser tool that can run script in a page, do this instead of `scan.mjs`.

1. Open the page with `#check` on the end of its address and read `#check-report`. It should start with `CHECKS PASSED`.
2. Open the page with `?theme=light`. Run the contents of [../assets/axe.min.js](../assets/axe.min.js) in it, then:

   ```js
   const r = await axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"], rules: { "target-size": { enabled: true } } });
   JSON.stringify({ problems: r.violations.map(v => [v.id, v.help, v.nodes.map(n => n.target.join(" "))]), look: r.incomplete.map(v => [v.id, v.help]) });
   ```

3. For each entry in the page's `SCENES`, run `await SCENES["<name>"]()`, wait a second for animations to end, and run axe again.
4. Repeat with `?theme=dark`, and at 320 pixels wide. At 320, also confirm that `document.documentElement.scrollWidth` is no more than `innerWidth`.
5. For every element with `role="slider"`: arrow keys change it, and tapping it shows less and more buttons that work and cover nothing, or its `data-tap` names controls that do the same.
6. For every element with the class `grab`: its `data-tap` names a control that does the same. `getComputedStyle(...).touchAction` is not `auto` on it, or on the whole drawing if it is a shape in one.
7. Work out the contrast of `--ink`, `--soft`, `--focus` and the idea colours against `--bg` in both themes. Text needs 4.5 and shapes need 3. Include colours the page named itself, and multiply in the `opacity` of anything faded.
8. Press every button until it disappears or switches off. `document.activeElement` must not become the `body`, or a disabled button. Anything it brings in earlier in the page must be announced. Watch `scrollWidth` at 320 pixels while you do this.

In the report, say the scan was done by hand, and list anything you skipped as not checked.
