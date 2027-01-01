# Where does the loop stop?: review

**Verdict:** Not ready
**Page:** `examples/for-loop-explorable.html`, kit version 3, reviewed 1 January 2027 (second review)
**Brief:** `skills/explorable-design/references/example-brief.md` (Draft)
**Standard:** WCAG 2.2 AA

The page is close. One access check fails, and two small differences from the brief need to be fixed or accepted by the designer.

There is no project profile, so this assumes the learners in the brief (new to loops, on a laptop or tablet), the standard embed code and no events. The reviewer did not build the page. The brief, the earlier report and the history stayed closed until the page had been used and these findings written down.

**Since this review:** every problem in the table below was fixed on 1 January 2027 by the builder, who scanned the page again and used it with simulated touch and keys (kit version 4). Everything after the problems table describes the page as it was before. The verdict stays Not ready until someone who did not fix it confirms the fixes.

## Problems

In the order learners would feel them. The first stops the page being ready. The next two do as well, unless the designer accepts them.

| Problem, as a learner would meet it | Suggested fix | Status |
| --- | --- | --- |
| Access: someone using a screen reader presses "Show everything" and is not told what it did. They land on the third number. The first number has also opened, but it is behind them, and nothing says so. Opening the numbers by using the page does announce each one | Announce it when the button is pressed, such as "You can now change all three numbers" | fixed, not confirmed |
| On a phone, the three numbers in the code are narrower to tap than the brief promises: 34 pixels wide on screens up to 400 pixels, and 40 up to 560. The brief says at least 44. They still meet WCAG 2.2 AA, which asks for 24, and the less and more buttons are full size | Widen the tap area without widening the code, or have the designer accept it, since the brief's learners use a laptop or tablet | fixed, not confirmed |
| Once the first number can be changed, pointing at the first dot no longer lights up its value, because the green ring lies over the dot. Every other dot works. The brief says pointing at a dot highlights its value | Pass pointing on the ring through to the dot beneath | fixed, not confirmed |
| The drawing still moves a little as the values change: up 4 pixels when a loop has no values, and down 8 on the narrowest phones when the values take two lines. This does not stop the page being ready | Reserve slightly more height for the values | fixed, not confirmed |

## What the scan found

- Scan: PASSED
- Page's own checks: CHECKS PASSED: 24 run, 0 failed
- Accessibility: 0 problems, 1 to look at by eye
- Looked at: opening view, everything open, all names, the error, walking a countdown, part way; in light, dark and at 320 pixels wide
- Loads or sends over the network: nothing found
- Scanner: axe-core 4.14.1

**To look at by eye:** contrast of the number line's labels. They use the page's main text colour and are easy to read in light and dark.

**Worth improving:** the scan also notes that the numbers are 34 by 44 pixels at 320 wide, as above. The page's own "Touch areas are at least 44 pixels" check measures only the gate and the first dot, so it passes.

## What was checked by using it

Chrome was driven with real key and mouse input and simulated touch, and the screenshots were looked at by eye.

**Against the brief:** no behaviour map row differs. Most were done by hand. Row 2 was done with other ends, and row 8 rests on the page's own check. All 1,521 settings were also compared with real Python (3.9), including the error for a step of 0, and every one matched.

Differences outside the rows: the size of the numbers on a phone, and pointing at the first dot, both as above. Row 13 also shows an arrow pointing away from the gate, which the brief mentions only for row 10. It helps.

The names and the four invitations match.

| Access check | Result | Notes |
| --- | --- | --- |
| 1. Tab reaches everything, in order, with an obvious focus | pass | |
| 2. The aha using only keys | pass | |
| 3. Focus after a button disappears or switches off | pass | Back, Forward, Reset and Show everything |
| 4. Nothing traps the focus | pass | |
| 5. The aha without dragging | pass | Tapping a number brings up less and more |
| 6. Nothing important only on pointing | pass | Walking shows the same link between dot and value |
| 7. Dragging follows the finger, and the page still scrolls | pass | Gate, first dot and number, at 320, 390 and 820 pixels wide. Simulated touch |
| 8. Controls say what they are, and their value | pass | Read from the accessibility tree |
| 9. Announcements say what happened | pass | "range 0, 4, 2. Ran 2 times: 0, 2." |
| 10. The aha from announcements alone | pass | That the end is never included can be heard |
| 11. New controls and names announced, or next in order | fail | Show everything is silent, and the first number is behind the focus. Passes when numbers open one at a time |
| 12. Works without colour | pass | Checked in greys, light only: filled and dotted dots, solid, dashed and dotted jumps, and the gate all stay distinct |
| 13. Contrast inside the drawing | pass | Runs still to come are now 7.0 in light and 8.5 in dark |
| 14. 320 pixels wide | pass | Nothing is cut off or covered, with the less and more buttons open and with 12 values |
| 15. Reduced motion | pass | Nothing moves |
| 16. Long movement and flashing | pass | The gate sways once, for about a second |
| 17. No time limit | pass | |
| 18. Mistakes can be undone | pass | |

**As a learner:** The gate sways, one short line says to drag it, and the aha is visible without reading: dots fill up to the gate and never land on it. Each wrong idea in the brief is contradicted by the picture, most clearly when the end moves and the dots stay put. Nothing is scored or held back for a right answer, and each name arrives after the thing it names.

**Embedded:** Tested with the standard `div` and script, with text above and below, at 1,100 and 390 pixels wide, on light and dark pages. The frame fitted, grew when controls and names appeared, and moved the text below. It matched the page each time, including a light page on a device set to dark.

**Events:** off. None were sent while the page was used inside the test page.

## Problems from the first review

Each was tried again. "Confirmed fixed" means it no longer happens.

| Earlier problem | Now |
| --- | --- |
| The gate does not follow a finger | Confirmed fixed, with simulated touch |
| The gate covers the first dot when they meet | Confirmed fixed, by touch and mouse |
| New numbers and names are not announced | Fixed when they open one at a time. Not fixed for Show everything |
| Runs still to come are almost invisible | Confirmed fixed |
| Back and Forward lose the keyboard focus | Confirmed fixed |
| On a phone, less and more cover the values, and the ring touches a number | Confirmed fixed |
| Pressing Back first hides "Drag the gate." | Confirmed fixed |
| The drawing drops 66 pixels during a drag | Confirmed fixed on a laptop. Small shifts of 4 to 8 pixels remain |
| The focus outline cuts through the label above | Confirmed fixed |
| A dot looks pressable but is not | Confirmed fixed |
| A dark box on a light web page | Confirmed fixed |

No new problem was traced to the fixes. Show everything was already silent, and the ring already blocked pointing at the first dot, in the earlier version. The first review did not list either.

## Still needs a person

- [ ] The designer approves the brief, which is still a draft
- [ ] Someone who knows the subject confirms the rules and wording
- [ ] Use it with a real screen reader (NVDA, JAWS, VoiceOver or TalkBack)
- [ ] Use it on a real phone or tablet, starting with dragging the gate
- [ ] Watch two or three learners use it. Say nothing, and note what they try first, what they say at the surprise, and where they stop
- [ ] Try it in Safari and Firefox. Only Chrome was used
