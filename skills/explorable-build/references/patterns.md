# Interaction patterns

The kit in [../assets/starter.html](../assets/starter.html) supplies the names in `code`. "Example" means [example-for-loop.html](example-for-loop.html), where you can see most of these working together.

## Contents

- [Choosing a control](#choosing-a-control)
- [State and drawing](#state-and-drawing)
- [Dragging](#dragging)
- [Linked views](#linked-views)
- [Walking through steps](#walking-through-steps)
- [Things that arrive later](#things-that-arrive-later)
- [Nonsense settings](#nonsense-settings)
- [Motion and chance](#motion-and-chance)
- [Access](#access)

## Choosing a control

| The learner is changing | Use |
| --- | --- |
| A number inside code, a formula or a sentence | `scrubber`: drag the number itself, or tap it for less and more buttons |
| A quantity with a position in the picture | Drag the thing itself with `onDrag`, plus a `scrubber` or slider for the same value |
| A quantity with no natural place | `<input type="range">` with a visible label and value |
| One of a few options | Radio buttons, or buttons with `aria-pressed` |
| Something on or off | A button with `aria-pressed`, or a checkbox |
| Where a piece goes | Drag it, and also let learners press the piece and then the place |

Use real buttons and inputs wherever they fit, since they already work with keyboards and screen readers.

## State and drawing

`createStore(start, render, settled)` holds the settings. `store.set({ ... })` redraws at once. `settled` runs when the learner pauses for 0.4 seconds, and again when they let go, so use it for anything that should not flicker past: announcements, names, errors, unlocking.

Keep only what the learner chose in the state. Work out everything else in the model each time.

Rebuilding a group of shapes with `innerHTML` on every change is fine for a few hundred shapes. For thousands, draw on a `<canvas>` and put the numbers in text beside it.

**The thing being dragged must stay in the page.** If `render` rebuilds it, the drag stops dead. Write drag handles into the HTML once and only change their `transform`; rebuild the shapes around them.

If several settings change together (a reset, or a change that ends a walk-through), do it in one `store.set`.

## Dragging

- `onDrag(el, { start, move, end })` handles mouse, pen and touch. Call `store.hold()` in `start` and `store.release()` in `end`.
- `svgPoint(svg, event)` gives the pointer's place in the drawing's own coordinates at any size.
- `onDrag` also ends the drag when the release is missed, such as outside the window. `end` can therefore receive an event with no useful position, so rely on the last `move`.
- Snap to meaningful values, and clamp to the range so a wild drag lands on the end.
- Give draggable things the class `grab`, which keeps vertical page scrolling working on touch screens. A thing that drags vertically needs `touch-action: none` instead. Browsers ignore `touch-action` on a shape inside an SVG and take the finger for scrolling, so it has to be on the whole drawing. `onDrag` copies it there.
- Touch areas need at least 44 pixels on screen. Drawings shrink on phones, so add a transparent shape sized with `svgUnits(svg, 44)` and resize it with the window (Example, `sizeHandles`).
- When two handles can meet, put their touch areas at different heights, and put the smaller one later in the drawing so it stays on top.

## Linked views

Give every shape and its matching number the same `data-` value, and light up both when either is pointed at (Example, the last block of the view). Repeat the colour in the code, the picture and the words. When one thing moves, its partner should change in the same `render`.

Pointing does not exist on touch screens, so it can add to the story but must not be the only way to see something.

## Walking through steps

Compute the whole run at once and keep the position as a number in the state. Then back and forward are both just `set({ walk })`, and going back can never go wrong. Show what has not happened yet as dashed outlines and lighter type instead of removing it, so the learner sees the whole while looking at one part. Do not fade it with `opacity`, which makes it too faint for many people to read. Any change to the settings returns to the finished run.

When a slider or marker picks a moment in the picture, make it the same width as the picture, so the marker sits directly under the moment it shows.

Switch Back and Forward off at the ends with `setOff(button, true)`, and ask with `isOff(button)`. The `disabled` attribute throws away the keyboard's place.

If the picture is wider than a phone, let it scroll sideways, scroll it to the current step on every change, and keep its row labels in view. Show a shadow at an edge that has more beyond it (the recursion example in the plugin's repository does all three).

Keep the opening line on screen until the learner changes a setting. Walking through is not a change.

Let the learner set the pace. If the brief asks for playing, move the same number on a timer and stop when they touch anything.

## Things that arrive later

- Unlock in `settled` and only when `!store.isHeld()`, so the page does not shift under a drag.
- Unlock because a control was **used**, whatever the result. Waiting for a particular result is a test in disguise.
- A locked `scrubber` shows its value as plain text, and glows once when it opens.
- Include "Show everything", and keep things unlocked after a reset.
- Show a name after the behaviour it describes, then leave it visible. Reserve the space so the visual does not jump.

## Nonsense settings

Let learners reach them, show what really happens, and add one short reason. When a drag passes through a nonsense value on the way elsewhere, show the plain result at once and hold the message until the learner pauses (Example, a step of 0). Quote real error messages exactly.

An empty result still needs something on screen that says "nothing happened, and here is where", such as the hollow dot in Example.

## Motion and chance

- Move things because the learner moved them. Save other movement for a change they would otherwise miss.
- For a change that needs to be followed, such as a piece crossing from one side to the other, use a CSS transition of 0.2 to 0.5 seconds. The state changes at once and the picture catches up.
- For simulations, step a fixed amount per frame from `requestAnimationFrame`, and stop when the page is hidden. Offer pause and a single step.
- The kit switches off CSS animation when the person asks for reduced motion. In script, check `calm()` and jump to the end.
- For anything random, use `seeded(seed)` and keep the seed in the state. A run can then be replayed and checked. A new sample is a new seed.

## Access

- Every drag needs two other ways to do the same thing: keys, and tapping without dragging. `scrubber` supplies both: arrow keys, Home and End, and less and more buttons when the number is tapped.
- The less and more buttons open just below the number, where they can cover something. Keep an empty place for them, `<span id="steps" class="steps-home"></span>`, and name it on the number with `data-steps-at="steps"`. Several numbers can share one place.
- For a piece that can go in several places, show a real button in each free place while it is picked up, such as "Put here", with the place in its `aria-label`. Otherwise a screen reader on a touch screen has no way to put it down.
- On anything else that drags, put `data-tap` with the `id`s of the controls that do the same by tapping, such as `data-tap="end"` on a gate that moves the end number. The scan fails without it.
- Before a term is named, labels for screen readers use the same everyday words as the screen. `scrubber` accepts a function as its `label` for this.
- A part of the page that scrolls sideways needs `tabindex="0"` and a name while it scrolls, so keys can reach it.
- At 320 pixels wide nothing may make the page scroll sideways, and labels in drawings should be at least 12 pixels tall on screen.
- Call `announce` from `settled` with the result in words, not the picture ("Ran 3 times: 0, 2, 4"). Pass whatever has just arrived as a second argument, so new controls and names are not silent: `announce(result, ["You can now change the first number."])`.
- A button that opens controls, such as "Show everything", calls `alsoSay("You can now change the first number.")` just before `store.set`, for each one it opens. Use `sayNow` for something that happens without changing the state, such as a piece being picked up, and name the places it can go.
- Text that grows, such as a list of what is waiting, needs room to wrap on a phone. Try the longest it can get.
- Lines and marks that show where a control can go, such as the track of a slider, need a contrast of 3. Use `--soft`, not `--line`.
- If a handle lies over something that lights up when pointed at, make the handle light it up too.
- Mark the drawing `aria-hidden="true"` only when the text beside it says the same thing.
- When a button hides itself after being pressed, move the focus somewhere sensible.
- Leave the outline on focused controls visible.
