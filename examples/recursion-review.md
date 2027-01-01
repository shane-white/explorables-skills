# What happens on the way back?: review

**Verdict:** Not ready
**Page:** `examples/recursion-explorable.html`, kit version 2, reviewed 1 January 2027
**Brief:** `examples/recursion-brief.md` (Approved for build, 29 December 2026)
**Standard:** WCAG 2.2 AA

There is no project profile, so this assumes the high schoolers in the brief on a laptop or tablet, the standard embed code and no events. The reviewer did not build the page, but had read the brief before opening it, so this was not the blind first look the review asks for.

**Since this review:** every problem below was fixed on 1 January 2027 by the builder, who scanned the page again and used it with simulated touch and keys (kit version 3). Everything after the problems table describes the page as it was before. The verdict stays Not ready until someone who did not fix it reviews it again.

## Problems

In the order learners would feel them. Those marked "access" stop the page being ready.

| Problem, as a learner would meet it | Suggested fix | Status |
| --- | --- | --- |
| Pressing Back first hides the line that says what to drag. Nothing else invites a first change | Keep the line until a setting changes | fixed, not reviewed again |
| Access: someone using a screen reader on a tablet or phone probably cannot move the print line, so never reaches the aha. The line says "Up and Down to move it", which needs a keyboard. Pressing it picks it up, but the places to put it are invisible to a screen reader. Found in the accessibility tree, not on a device | While a line is picked up, make each free place a real button, such as "Put print(n) below the call" | fixed, not reviewed again |
| Someone using only keys can pick the line up with Enter, but then cannot reach a place to put it. The arrow keys do work | The same fix | fixed, not reviewed again |
| Access: a screen reader does not announce new controls. The stop line opens earlier in the order than the spare line that unlocked it, so it is easy to miss. New names are silent too | Add a short line to the announcement, such as "You can now cross out the stop line" | fixed, not reviewed again |
| Access: while walking, the parts still to come are very faint: labels such as "n = 1" at 1.8 when text needs 4.5, and bar outlines at 2.1 when shapes need 3. In light mode the stripes that mean "waiting" are 2.0, and the dashed outline of an empty place is 1.7 | Use readable colours with dashes or outlines, not fading, and darken the stripes and the dashed outline | fixed, not reviewed again |
| Access: using only keys, pressing Back to the first moment or Forward to the last switches that button off, and the focus outline vanishes. Tab does carry on from the same place | Keep the button focusable and let it do nothing, or move focus to the other button | fixed, not reviewed again |
| Access: on a phone, bigger runs continue off the right edge, which is the side the aha is on. Walking does not bring the current moment into view: at 320 pixels wide with a start of 6, late moments happen out of sight | Scroll the chart to follow the current moment, and show that there is more to the right | fixed, not reviewed again |
| Access: on a phone, the less and more buttons for the starting number cover the spare print line as it arrives, so a tap meant for it can press "more" | Put the buttons where they cover nothing | fixed, not reviewed again |
| When a call finishes and no print line is below the call, the empty place is lit as the line now running | Light the end of the function, or nothing | fixed, not reviewed again |
| On a light web page, a learner whose device is set to dark sees a black box | Add `data-theme="light"` to the embed code if the site is always light | fixed, not reviewed again |

## What the scan found

- Scan: PASSED
- Page's own checks: CHECKS PASSED: 37 run, 0 failed
- Accessibility: 0 problems, 1 to look at by eye
- Looked at: opening view, everything open, all names, a tile picked up by pressing, walking, part way, the error; in light, dark and at 320 pixels wide
- Loads or sends over the network: nothing found
- Scanner: axe-core 4.14.1

**To look at by eye:** contrast of labels in the drawing. Measured by hand: see line 13. The scan does not measure this page's own colours for calls, waiting, printing and errors, because it looks only for the kit's colour names.

**The scan's "everything open" scene** puts both print lines in one place, which a learner cannot do, and the scenes after it inherit that. The scene should put the spare line below the call.

**The page's own checks:** every row of the behaviour map has one, with expected values from the brief.

## What was checked by using it

Chrome was driven with real key, mouse and simulated touch input, with a short look in a second browser window.

**Against the brief:** rows 1 to 22 all match. None were left unchecked. The sway in row 1 and the sliding dots in row 2 rest on the page's own checks, not on watching the movement.

Differences outside the rows:

- **Touch:** the page's tapping works as the brief asks for a sighted learner. The starting number also has less and more buttons, which the brief did not name.
- **Lit line:** the brief says the line now running is highlighted. The page also lights an empty place, as above.
- **Sketch:** it labels the starting number and the `n = 0` bar ("stops"). The page has neither label.
- **Scrolling chart:** the brief allows it, but does not say what happens to the current moment when it is out of view.

The names match. Three invitations were done by hand; "six calls waiting" rests on the page's own check. Two settings the checks do not cover, start 2 with only the spare line below and start 5 with both lines, printed the same numbers as Python.

The brief was brought up to the current template after this review. Its tapping cell for the starting number, and the exact announcements for Reset and the stop line, were written from the page because the brief had not spelled them out. Please confirm them.

| Access check | Result | Notes |
| --- | --- | --- |
| 1. Tab reaches everything, in order, with an obvious focus | pass | See line 3 for where the outline vanishes |
| 2. The aha using only keys | pass | |
| 3. Focus after a button disappears | fail | Reset and Show everything are fine. Back and Forward lose focus when they switch off |
| 4. Nothing traps the focus | pass | |
| 5. The aha without dragging | pass | Tap the print line, then a place. Nothing says so, though places light up after the first tap |
| 6. Nothing important only on pointing | pass | |
| 7. The page scrolls from beside a control | pass | It does not scroll when a finger starts on a print line or on the long marker strip. Simulated touch |
| 8. Controls say what they are, and their value | fail | The print line gives instructions only for a keyboard, and the places to put it are missing |
| 9. Announcements say what happened | pass | "dive 3, print below the call. 4 calls. Printed 1, 2, 3." |
| 10. The aha from announcements alone | pass | With a keyboard, walking says "n is 1, prints 1. Paused: 3, 2." For touch, see line 8 |
| 11. New controls and names announced, or next in order | fail | The stop line opens earlier in the order, silently |
| 12. Works without colour | pass | Checked in greys, light and dark |
| 13. Contrast inside the drawing | fail | Light and dark: faded labels 1.78 and 2.41, unfinished outlines 2.10 and 3.05, stripes 2.01 and 3.16, empty place 1.66 and 2.10. Other labels pass |
| 14. 320 pixels wide | fail | The chart is cut off and does not follow the walk, and buttons cover the spare line. The page itself does not scroll sideways |
| 15. Reduced motion | pass | Dots jump and the tile stays still |
| 16. Long movement and flashing | pass | One short sway |
| 17. No time limit | pass | |
| 18. Mistakes can be undone | pass | |

**As a learner:** There is something to do straight away, and the aha survives without the text: the same three dots cross the striped wait and the output turns round. Each wrong idea is contradicted on screen, and crossing out the stop line is a strong surprise. Nothing is scored or held back for a right answer. Walking is where "waiting, then carrying on" is clearest, but nothing invites it, so some learners will finish without trying it or meeting the name "call stack".

**Embedded:** Tested with the standard `div` and script, text above and below, at 1,200 and 390 pixels wide, in light and dark. The frame fitted, grew when controls and invitations appeared, and moved the text below. The page scrolled when a finger started inside the frame. A dark frame looks out of place on a light page.

**Events:** off. The page sends none.

## Still needs a person

- [ ] Someone who knows the subject confirms the rules and wording
- [ ] Use it with a real screen reader (NVDA, JAWS, VoiceOver or TalkBack), including moving the print line on a tablet
- [ ] Use it on a real phone or tablet
- [ ] Watch two or three learners use it. Say nothing, and note what they try first, what they say at the surprise, and where they stop
- [ ] Try it in Safari and Firefox. Only Chrome-based browsers were used
- [ ] Watch the print line sway and the dots slide
- [ ] The designer confirms the wording added to the brief's Access table
