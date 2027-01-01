# Running the checks

Open the page with `#check` on the end of its address. The checks play through the page and add a report at the bottom, starting with `CHECKS PASSED` or `CHECKS FAILED`. If the page is already open, reload it after adding `#check`. Learners never see this unless they add it themselves.

## With a browser tool

Open the address, wait for `check-report` to appear, and read the text of that element.

## From a command line

Chrome, Edge and Chromium can do it without opening a window. Use whichever is installed:

| System | Usual place |
| --- | --- |
| Windows | `C:\Program Files\Google\Chrome\Application\chrome.exe`, or `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe` |
| Mac | `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome` |
| Linux | `google-chrome`, `chromium` |

Use a full `file:///` address with forward slashes, and an empty temporary folder for the profile so it does not touch the person's own browser.

Run the checks, then read the `check-report` element from the output:

```
<browser> --headless --disable-gpu --user-data-dir=<temp folder> --virtual-time-budget=30000 --dump-dom "file:///<path>/page.html#check"
```

Take a screenshot:

```
<browser> --headless --disable-gpu --user-data-dir=<temp folder> --virtual-time-budget=3000 --window-size=1100,800 --screenshot=<full path>.png "file:///<path>/page.html"
```

- **Dark mode:** put `?theme=dark` on the address, before any `#check`.
- **Phone width:** some versions will not go below 500 pixels wide. If so, take the picture of a small page that holds the explorable in a 375-pixel-wide `iframe`.
- **A particular moment:** make a temporary copy of the page with a line at the end that sets the state, such as `store.set({ end: 6, step: 2 })`, and delete the copy afterwards.
- **No report in the output:** the page stopped before the checks ran, usually because of a script error, or it needs a larger time budget.

## Testing the model alone

The model is plain JavaScript with no page access. With Node, copy the contents of `<script id="model">` into a temporary `.cjs` file, `require` it, and compare its results with the source of truth. Without Node, add the comparison to the page's checks, with the expected values written in.

## Touch, keys and screen readers

The page's own checks imitate input inside the page, so they cannot notice the browser taking over a drag. If you have the explorable-review skill, its `scripts/play.mjs` sends real touch, mouse and key input.

## Writing checks that mean something

- Read the screen (positions, counts, text), not `store.get()`.
- Use `user.drag` for at least one check per draggable thing, and `user.tap` for one number, since keys, drags and taps take different paths.
- Wait with `await user.pause()` for anything that appears after the learner pauses or lets go.
- List moments in `SCENES` that a learner could really reach, including one part way through a walk, where later steps are still to come, and the one with the longest text on screen.
- Each check starts from the fresh state you pass to `runChecks`, including locked controls and hidden names.
