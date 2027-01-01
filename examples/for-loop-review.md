# Where does the loop stop?: review

**Verdict:** Not ready
**Page:** `examples/for-loop-explorable.html`, kit version 2, reviewed 1 January 2027
**Brief:** `skills/explorable-design/references/example-brief.md` (Draft)
**Standard:** WCAG 2.2 AA

There is no project profile, so this assumes new programmers on a laptop or tablet, the standard embed code and no events. The reviewer did not build the page, but had read the brief before opening it, so this was not the blind first look the review asks for.

**Since this review:** every problem below was fixed on 1 January 2027 by the builder, who scanned the page again and used it with simulated touch and keys (kit version 3). Everything after the problems table describes the page as it was before. The verdict stays Not ready until someone who did not fix it reviews it again.

## Problems

In the order learners would feel them. The first four, and the two marked "access", stop the page being ready.

| Problem, as a learner would meet it | Suggested fix | Status |
| --- | --- | --- |
| On a touch screen, "Drag the gate" does not work. The gate moves one number or none, then lets go, because the browser takes the finger movement for scrolling. The first dot does the same. Dragging the numbers in the code works. Seen in Chrome with simulated touch, at phone and tablet widths | Put `touch-action: pan-y` on the whole drawing. Trying this in the open page fixed it. The cause is in the shared kit, so fix it there too | fixed, not reviewed again |
| After moving start onto the end, the gate covers the first dot. Dragging the dot back moves the gate instead, so a learner changes the wrong number and gets no explanation | Put the first dot's drag area in front of the gate's near the number line | fixed, not reviewed again |
| Access: someone using a screen reader is not told when a new number can be changed. Step is next in order, but start opens behind them. The sentences that name each idea are not announced either | Add a short line to the announcement, such as "You can now change the first number", and include the new name | fixed, not reviewed again |
| Access: while walking through the loop, the values, dots and jumps still to come are almost invisible. Contrast is about 1.6 for the numbers, which need 4.5, and 1.4 for the jumps, which need 3 | Show what is still to come with outlines or dashes in a readable colour, not by fading | fixed, not reviewed again |
| Access: using only keys, pressing Back to the first run or Forward to the end switches that button off, and the focus outline vanishes. Tab does carry on from the same place | Keep the button focusable and let it do nothing, or move focus to the other button | fixed, not reviewed again |
| Access: on a phone, the less and more buttons cover the list of values while the learner is changing them. The ring round the first dot also touches the number below it | Put the buttons where they cover nothing, and make the ring smaller or the number lower on small screens | fixed, not reviewed again |
| Pressing Back first hides "Drag the gate." Nothing else invites a first change | Keep the line until a number changes | fixed, not reviewed again |
| While dragging the gate to the right, the drawing drops (by 66 pixels on a laptop, once there are 11 values) because the list of values moves below the code | Reserve the space, or always put the list below the code | fixed, not reviewed again |
| With the keyboard, the focus outline cuts through the label above the number ("step") | Raise the labels a little | fixed, not reviewed again |
| A dot shows a hand pointer, as if it can be pressed, but pressing does nothing | Use the normal pointer, or make a press walk to that run | fixed, not reviewed again |
| On a light web page, a learner whose device is set to dark sees a black box | Add `data-theme="light"` to the embed code if the site is always light | fixed, not reviewed again |

## What the scan found

- Scan: PASSED
- Page's own checks: CHECKS PASSED: 20 run, 0 failed
- Accessibility: 0 problems, 1 to look at by eye
- Looked at: opening view, everything open, all names, the error, walking a countdown; in light, dark and at 320 pixels wide
- Loads or sends over the network: nothing found
- Scanner: axe-core 4.14.1

**To look at by eye:** contrast of labels in the drawing. The number line's own labels are fine. The scan missed the faded numbers because its walking scene stops at the last run, where nothing is faded.

**Worth improving:** at 320 pixels wide, the three numbers are 34 by 44 pixels. 44 is easier to tap.

**The page's own checks:** every row of the behaviour map has one, with expected values from the brief. They imitate touches inside the page, so they cannot notice the browser taking over a drag, or one shape covering another.

## What was checked by using it

Chrome was driven with real key, mouse and simulated touch input, with a short look in a second browser window.

**Against the brief:** rows 1 to 15 all match with a mouse or keyboard. None were left unchecked.

Differences:

- **Row 2 by touch:** the gate does not follow the finger.
- **After row 12:** the first dot cannot be dragged away, as above. The brief says start can be changed by dragging it.
- **Row 13:** the page also draws an arrow pointing away from the gate. The brief mentions the arrow only for row 10. It helps.
- **Not in the brief:** the drawing drops when the list of values gets long.

The names and four invitations match. Four settings the page's checks do not cover, (2, 12, 3), (11, 2, -4), (7, 7, -2) and (1, 12, 4), gave the same values as Python.

| Access check | Result | Notes |
| --- | --- | --- |
| 1. Tab reaches everything, in order, with an obvious focus | pass | The outline cuts through a label. See line 3 for where it vanishes |
| 2. The aha using only keys | pass | |
| 3. Focus after a button disappears | fail | Reset and Show everything are fine. Back and Forward lose focus when they switch off |
| 4. Nothing traps the focus | pass | |
| 5. The aha without dragging | pass | Tapping a number works. Tapping the gate does nothing, and nothing says to tap the number |
| 6. Nothing important only on pointing | pass | Pointing links a dot to its value; walking shows the same |
| 7. The page scrolls from beside a control | pass | Also when starting on the gate. Simulated touch |
| 8. Controls say what they are, and their value | pass | Read from the accessibility tree |
| 9. Announcements say what happened | pass | "range 0, 6, 2. Ran 3 times: 0, 2, 4." |
| 10. The aha from announcements alone | pass | That the end is never included can be heard. Why a jump stops short is only in the drawing |
| 11. New controls and names announced, or next in order | fail | Start opens earlier in the order, silently |
| 12. Works without colour | pass | Checked in greys, light and dark |
| 13. Contrast inside the drawing | fail | Faded runs: numbers 1.57 light and 1.90 dark, jumps 1.39 and 1.56. Everything else passes |
| 14. 320 pixels wide | fail | Buttons cover the values, and the ring touches a number. Nothing scrolls sideways |
| 15. Reduced motion | pass | Nothing moves |
| 16. Long movement and flashing | pass | The gate sways once, for 1.1 seconds |
| 17. No time limit | pass | |
| 18. Mistakes can be undone | pass | |

**As a learner:** With a mouse the gate sways, asks to be dragged, and the aha is visible without reading: dots fill up to the gate and never land on it. Each wrong idea in the brief is contradicted by the picture, most clearly when the end moves and the dots stay put. Nothing is scored or held back for a right answer, and names arrive after the thing they name. On a tablet, though, the first thing the page asks for does not work.

**Embedded:** Tested with the standard `div` and script, text above and below, at 1,200 and 390 pixels wide, in light and dark. The frame fitted, grew when names and invitations appeared, and moved the text below. The page scrolled when a finger started inside the frame. A dark frame looks out of place on a light page.

**Events:** off. The page sends none.

## Still needs a person

- [ ] Someone who knows the subject confirms the rules and wording
- [ ] Use it with a real screen reader (NVDA, JAWS, VoiceOver or TalkBack)
- [ ] Use it on a real phone or tablet, starting with dragging the gate
- [ ] Watch two or three learners use it. Say nothing, and note what they try first, what they say at the surprise, and where they stop
- [ ] Try it in Safari and Firefox. Only Chrome-based browsers were used
- [ ] The designer approves the brief, which is still a draft
