# What happens on the way back?: review

**Verdict:** Not ready, until the designer answers one question
**Page:** `examples/recursion-explorable.html`, kit version 4, reviewed 1 January 2027 (third review, a recheck of the fixes)
**Brief:** `examples/recursion-brief.md` (Approved for build, 29 December 2026)
**Standard:** WCAG 2.2 AA

Nothing on the page has to be fixed. The scan passed, no access check fails, and all six problems from the second review are gone. What remains is a decision: the page leaves out one word shown in the brief's sketch, and a page can only be marked ready once the designer has accepted every difference.

**For the designer:** the brief's sketch has the word "stops" inside the `n = 0` bar. The page leaves that bar blank. The brief's text never asks for the word, so it may only be a caption on the sketch. Is it all right to leave it out? If yes, the verdict becomes Ready. The first review mentioned this. The second wrongly said there were no other differences.

There is no project profile, so this assumes the high schoolers in the brief on a laptop or tablet, the standard embed code and no events. The reviewer built neither the page nor the fixes, and tried to repeat each problem before reading what had been changed.

## Problems

In the order learners would feel them. The first needs the designer's answer. The others do not stop the page being ready.

| Problem, as a learner would meet it | Suggested fix | Status |
| --- | --- | --- |
| The `n = 0` bar does not say "stops", as it does in the sketch | Accept it, or add the word where there is room | open, for the designer |
| While walking on a laptop or tablet, the spare tray slides sideways, by up to about 95 pixels, as the "paused here" list grows and shrinks beside it. In a narrow window, about 560 to 660 pixels wide, a long list pushes the tray below the code and the chart jumps down by 106 pixels. It was like this before the fixes | Keep room for the longest list, so nothing beside it moves | open, minor |
| On the narrowest phones, a finished run from 6 with the print line below the call now opens at its end, so it reads 2, 3, 4, 5, 6 and the 1 is off to the left. Cut-off bars and the scroll bar show there is more, but the shadow on that side is hidden behind the labels. This comes with the fix for the opposite problem | Draw the shadow beside the labels | open, minor |
| With a screen reader, while a print line is picked up, every press of Back or Forward repeats where it can go. Picking it up very quickly after another change can say so twice. This comes with the fixes | Say it once for each time it is picked up | open, minor |

## What the scan found

- Scan: PASSED
- Page's own checks: CHECKS PASSED: 47 run, 0 failed
- Accessibility: 0 problems, 5 to look at by eye
- Looked at: opening view, everything open, all names, a tile picked up by pressing, walking, part way, walking, most calls waiting, the error; in light, dark and at 320 pixels wide. It also pressed every button from every scene
- Loads or sends over the network: nothing found
- Scanner: axe-core 4.14.1

**To look at by eye:**

- **Labels in the drawing:** all measured pairs passed in the second review, and their colours have not changed. The lowest is 4.8.
- **The pale blue and pale orange fills:** decoration. Each sits inside a clear outline.

## What was checked by using it

Chrome was driven with real key and mouse input and simulated touch, and the screenshots were looked at by eye. The recheck covered the earlier problems and everything the fixes could have affected. Results marked "kept" come from the second review, because nothing that could change them was touched.

**Against the brief:** kept: rows 1 to 22 match. All 70 arrangements matched real Python (3.9), and the part of the page that works them out has not changed. Rows 8, 13 and 18 rest on the page's own checks. The names match, and all four invitations can be done. "Six calls waiting" was done again at 320 pixels wide, and all six can be read. The sketch differs by one word, as above.

| Access check | Result | Notes |
| --- | --- | --- |
| 1. Tab reaches everything, in order, with an obvious focus | pass | Rechecked |
| 2. The aha using only keys | pass | Rechecked |
| 3. Focus after a button disappears or switches off | pass | Rechecked: Show everything, Reset and Put here. Back and Forward kept, and pressed by the scan |
| 4. Nothing traps the focus | pass | Kept |
| 5. The aha without dragging | pass | Rechecked |
| 6. Nothing important only on pointing | pass | Kept |
| 7. Dragging follows the finger, and the page still scrolls | pass | Rechecked. Simulated touch |
| 8. Controls say what they are, and their value | pass | Rechecked in the accessibility tree |
| 9. Announcements say what happened | pass | Rechecked, including quick presses one after another. Nothing was lost |
| 10. The aha from announcements alone | pass | Kept |
| 11. New controls and names announced, or next in order | pass | Failed last time. Show everything names all three new controls, and picking up a print line says where it can go |
| 12. Works without colour | pass | Rechecked in greys, light only |
| 13. Contrast inside the drawing, and parts of controls | pass | Failed last time. The marker's track and ticks are now 7.0 in light and 8.5 in dark |
| 14. 320 pixels wide | pass | Failed last time. The page stays within the screen and the chart follows the walk, at every moment tried |
| 15. Reduced motion | pass | Kept |
| 16. Long movement and flashing | pass | Kept |
| 17. No time limit | pass | Kept |
| 18. Mistakes can be undone | pass | Kept |

**As a learner:** kept: there is something to do straight away, and the aha survives without the text: the dots slide across the striped wait and the output turns round. Each wrong idea is contradicted on screen, and crossing out the stop line is a strong surprise. Nothing is scored or held back for a right answer. Walking is where "waiting, then carrying on" is clearest, but nothing invites it until the last list of things to try, so some learners may never meet the name "call stack".

**Embedded:** Tested again at 390 pixels wide, in a dark page, and in a light page on a device set to dark, using the standard embed script. The frame fitted, grew when new things appeared, moved the text below, matched the page, and no longer scrolls sideways with the stop line crossed out. The wide width was checked in the second review.

**Events:** off. None reached the web page.

## Problems from the second review

Each was tried again the way it was found. "Confirmed fixed" means it no longer happens.

| Problem | Now |
| --- | --- |
| On a phone, "paused here" runs off the screen | Confirmed fixed at 288, 320, 358, 375 and 390 pixels wide. It wraps onto a second line, and nothing below it moves at 320 or 375 |
| After picking up a print line, the place above it is easy to miss | Confirmed fixed. The message now names each free place. Tab still reaches that place backwards, which the access check allows once it is announced |
| Show everything is silent for screen readers | Confirmed fixed, also when a line is picked up straight afterwards |
| The marker's track is too faint | Confirmed fixed, light and dark |
| "Nothing printed" loses its first letters while walking | Confirmed fixed |
| A finished long run hides its last printed numbers on a phone | Confirmed fixed. On the narrowest phones the first number can now be hidden instead, as listed above |

The 10 problems from the first review stay fixed, as far as can be told without a real device. New controls and faint parts were only partly fixed at the second review, and both are in the list above.

## Still needs a person

- [ ] The designer accepts or declines leaving out "stops"
- [ ] Someone who knows the subject confirms the rules and wording
- [ ] Use it with a real screen reader (NVDA, JAWS, VoiceOver or TalkBack), including moving the print line on a tablet
- [ ] Use it on a real phone or tablet
- [ ] Watch two or three learners use it. Say nothing, and note what they try first, what they say at the surprise, and where they stop
- [ ] Try it in Safari and Firefox. Only Chrome was used
- [ ] The designer confirms the wording added to the brief's Access table, and the brief's later change from "faint outlines" to readable dashed ones
