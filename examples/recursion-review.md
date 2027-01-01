# What happens on the way back?: review

**Verdict:** Not ready
**Page:** `examples/recursion-explorable.html`, kit version 3, reviewed 1 January 2027 (second review)
**Brief:** `examples/recursion-brief.md` (Approved for build, 29 December 2026)
**Standard:** WCAG 2.2 AA

The page does what the brief asks, but three access checks fail: fitting on a phone, hearing about new controls, and the contrast of the marker's track.

There is no project profile, so this assumes the high schoolers in the brief on a laptop or tablet, the standard embed code and no events. The reviewer did not build the page. The brief, the earlier report and the history stayed closed until the page had been used and these findings written down.

**Since this review:** every problem in the table below was fixed on 1 January 2027 by the builder, who scanned the page again and used it with simulated touch and keys (kit version 4). Everything after the problems table describes the page as it was before. The verdict stays Not ready until someone who did not fix it confirms the fixes.

## Problems

In the order learners would feel them. Those marked "access" stop the page being ready.

| Problem, as a learner would meet it | Suggested fix | Status |
| --- | --- | --- |
| Access: on a phone, the "paused here" list runs off the right of the screen while walking. At 320 pixels wide it cuts off the last of six waiting calls, which is exactly what one invitation asks learners to find. With the stop line crossed out, it also runs off at 375 pixels, and at 390 once embedded. The page becomes wider than the screen, by up to 59 pixels | Let the list wrap onto a second line, or put it on its own line on small screens | fixed, not confirmed |
| Access: after picking up a print line that is below the call, pressing Tab skips the new "Put here" button above it, because that button comes earlier. The message says only "Choose where to put it", not where the places are. Up and Down still work | Name the free places in the message, such as "You can put it above the call" | fixed, not confirmed |
| Access: someone using a screen reader presses "Show everything" and is not told what it did. They land on the starting number. The stop line has also opened, but it is behind them, and nothing says so | Announce it when the button is pressed, such as "You can now change the starting number, use a spare print line and cross out the stop line" | fixed, not confirmed |
| Access: the track and ticks that the round marker slides along are too faint for some learners: 1.7 in light and 2.1 in dark, when shapes that carry meaning need 3. They show how far through the run the learner is. The marker itself is clear, and Back and Forward do the same job | Draw the track and ticks in the darker grey already used for quiet text | fixed, not confirmed |
| On the narrowest phones, walking with nothing printed shows "printed thing printed", because the chart scrolls and the row's label covers the start of "Nothing printed" | Keep those words still while the chart scrolls | fixed, not confirmed |
| On a narrow phone, a finished long run shows its beginning, so the last printed numbers start off screen. A shadow and a scroll bar do show there is more. This does not stop the page being ready | After a change, scroll to the last number printed | fixed, not confirmed |

## What the scan found

- Scan: PASSED
- Page's own checks: CHECKS PASSED: 43 run, 0 failed
- Accessibility: 0 problems, 5 to look at by eye
- Looked at: opening view, everything open, all names, a tile picked up by pressing, walking, part way, the error; in light, dark and at 320 pixels wide
- Loads or sends over the network: nothing found
- Scanner: axe-core 4.14.1

**To look at by eye:**

- **Labels in the drawing:** all measured pairs pass. The lowest is 4.8, for orange on the pale blue bars.
- **The pale blue and pale orange fills:** decoration. Each sits inside a clear outline, at 5.3 or more in light.

**What the scan missed:** the phone problem, because its walking scene stops when only a few calls are waiting. It does not measure the marker's track.

## What was checked by using it

Chrome was driven with real key and mouse input and simulated touch, and the screenshots were looked at by eye.

**Against the brief:** no behaviour map row differs. Most were done by hand. Rows 8, 13 and 18 rest on the page's own checks. All 70 arrangements of starting number, print lines and stop line were also compared with real Python (3.9): the order of moments, what was printed and which calls were waiting. Every one matched, and with the stop line off Python raised the same error.

Differences outside the rows: none beyond the problems above. The names match. All four invitations can be done. "Print 1 up to 5" was tried by hand with 6, and rests on the page's own check for 5.

| Access check | Result | Notes |
| --- | --- | --- |
| 1. Tab reaches everything, in order, with an obvious focus | pass | See line 11 for the "Put here" button |
| 2. The aha using only keys | pass | Both with Down, and by picking up and putting down |
| 3. Focus after a button disappears or switches off | pass | Back, Forward, Reset, Show everything and Put here |
| 4. Nothing traps the focus | pass | |
| 5. The aha without dragging | pass | Tap the print line, then "Put here" |
| 6. Nothing important only on pointing | pass | |
| 7. Dragging follows the finger, and the page still scrolls | pass | Print line and marker. The chart scrolls sideways under a finger. Simulated touch |
| 8. Controls say what they are, and their value | pass | Read from the accessibility tree |
| 9. Announcements say what happened | pass | "dive 3, print below the call. 4 calls. Printed 1, 2, 3." |
| 10. The aha from announcements alone | pass | Walking says "n is 1, prints 1. Paused: 3, 2." |
| 11. New controls and names announced, or next in order | fail | Show everything is silent, and "Put here, above the call" comes before the line just picked up. Passes when controls open one at a time |
| 12. Works without colour | pass | Checked in greys, light only |
| 13. Contrast inside the drawing | fail | The marker's track and ticks. The chart passes: stripes 3.9 light and 3.2 dark, labels 4.8 or more |
| 14. 320 pixels wide | fail | The "paused here" list is cut off and widens the page. The chart does follow the walk |
| 15. Reduced motion | pass | Dots jump and the tile stays still |
| 16. Long movement and flashing | pass | One short sway |
| 17. No time limit | pass | |
| 18. Mistakes can be undone | pass | |

**As a learner:** There is something to do straight away, and the aha survives without the text: the dots slide across the striped wait and the output turns round. Each wrong idea is contradicted on screen, and crossing out the stop line is a strong surprise. Nothing is scored or held back for a right answer. Walking is where "waiting, then carrying on" is clearest, but nothing invites it until the last list of things to try, so some learners may never meet the name "call stack".

**Embedded:** Tested with the standard `div` and script, with text above and below, at 1,100 and 390 pixels wide, on light and dark pages. The frame fitted, grew when controls and names appeared, and moved the text below. It matched the page each time, including a light page on a device set to dark. In separate plain frames, one 358 pixels wide, as on a 390 pixel phone, scrolled sideways with the stop line crossed out.

**Events:** off. None were sent while the page was used inside the test page.

## Problems from the first review

Each was tried again. "Confirmed fixed" means it no longer happens.

| Earlier problem | Now |
| --- | --- |
| Pressing Back first hides the opening line | Confirmed fixed |
| A screen reader on a tablet cannot move the print line | Fixed as far as can be told here: the free places are now real, named buttons. Needs a real device |
| With keys, a picked-up line cannot be put down | Confirmed fixed, but a place above the line is easy to miss, as above |
| New controls and names are not announced | Fixed when they open one at a time. Not fixed for Show everything |
| Parts still to come, stripes and the empty place are too faint | Confirmed fixed. The marker's track was not listed then, and is still faint |
| Back and Forward lose the keyboard focus | Confirmed fixed |
| On a phone, the chart does not follow the walk | Confirmed fixed, at every moment of a run from 6 at 320 pixels wide |
| Less and more cover the spare print line | Confirmed fixed |
| An empty place is lit as the running line | Confirmed fixed |
| A dark box on a light web page | Confirmed fixed |

The new "Put here" buttons brought the Tab order problem with them, and the chart now scrolling by itself is what hides part of "Nothing printed". The "paused here" list already ran off the screen before the fixes. The first review missed it, and wrongly said the page does not scroll sideways.

## Still needs a person

- [ ] Someone who knows the subject confirms the rules and wording
- [ ] Use it with a real screen reader (NVDA, JAWS, VoiceOver or TalkBack), including moving the print line on a tablet
- [ ] Use it on a real phone or tablet
- [ ] Watch two or three learners use it. Say nothing, and note what they try first, what they say at the surprise, and where they stop
- [ ] Try it in Safari and Firefox. Only Chrome was used
- [ ] The designer confirms the wording added to the brief's Access table, and the brief's later change from "faint outlines" to readable dashed ones
