# Where does the loop stop?: review

**Verdict:** Not ready, until the designer answers one question
**Page:** `examples/for-loop-explorable.html`, kit version 4, reviewed 1 January 2027 (third review, a recheck of the fixes)
**Brief:** `skills/explorable-design/references/example-brief.md` (Draft)
**Standard:** WCAG 2.2 AA

Nothing on the page has to be fixed. The scan passed, no access check fails, and all four problems from the second review are gone. What remains is a decision: the page does one helpful thing the brief does not mention, and a page can only be marked ready once the designer has accepted every difference.

**For the designer:** when the start is dragged past the end, such as `range(12, 5, 1)`, the page draws a small arrow pointing away from the gate. The brief asks for this arrow only when the step is negative (row 10), not here (row 13). It shows why the loop never runs. Is it all right to keep it? If yes, the verdict becomes Ready.

There is no project profile, so this assumes the learners in the brief (new to loops, on a laptop or tablet), the standard embed code and no events. The reviewer built neither the page nor the fixes, and tried to repeat each problem before reading what had been changed.

## Problems

In the order learners would feel them. The first needs the designer's answer. The others do not stop the page being ready.

| Problem, as a learner would meet it | Suggested fix | Status |
| --- | --- | --- |
| With the start past the end, an arrow the brief does not mention points away from the gate | Accept it and add it to row 13 of the brief, or remove it there | open, for the designer |
| On a phone, stopping on a step of 0 pushes the drawing down by 25 pixels, because Python's error takes two lines. It was like this before the fixes | Reserve one more line for the error on small screens | open, minor |
| Someone exploring by touch with a screen reader hears "end" on the number, but "Less: Second number, where the gate stands" on a less button that was already open when the number was named. Closing and opening the buttons puts it right. Found in the accessibility tree | Update the buttons' names when the number gets its name | open, minor |

## What the scan found

- Scan: PASSED
- Page's own checks: CHECKS PASSED: 28 run, 0 failed
- Accessibility: 0 problems, 1 to look at by eye
- Looked at: opening view, everything open, all names, the error, walking a countdown, part way; in light, dark and at 320 pixels wide. It also pressed every button from every scene
- Loads or sends over the network: nothing found
- Scanner: axe-core 4.14.1

**To look at by eye:** contrast of the number line's labels. They use the page's main text colour and are easy to read in light and dark.

## What was checked by using it

Chrome was driven with real key and mouse input and simulated touch, and the screenshots were looked at by eye. The recheck covered the earlier problems and everything the fixes could have affected. Results marked "kept" come from the second review, because nothing that could change them was touched.

**Against the brief:** kept: rows 1 to 15 match, apart from the arrow in row 13. All 1,521 settings matched real Python (3.9), and the part of the page that works them out has not changed. Row 8 rests on the page's own check. The names and the four invitations match.

| Access check | Result | Notes |
| --- | --- | --- |
| 1. Tab reaches everything, in order, with an obvious focus | pass | Rechecked |
| 2. The aha using only keys | pass | Rechecked |
| 3. Focus after a button disappears or switches off | pass | Rechecked: Back, Forward, Reset and Show everything |
| 4. Nothing traps the focus | pass | Kept |
| 5. The aha without dragging | pass | Rechecked. Each number opens its own less and more buttons, even when tapped near its neighbour |
| 6. Nothing important only on pointing | pass | Rechecked, including the first dot under its ring |
| 7. Dragging follows the finger, and the page still scrolls | pass | Gate, first dot and all three numbers dragged again. Scrolling kept. Simulated touch |
| 8. Controls say what they are, and their value | pass | Rechecked. See the minor problem above |
| 9. Announcements say what happened | pass | Rechecked, including quick presses one after another. Nothing was lost |
| 10. The aha from announcements alone | pass | Kept |
| 11. New controls and names announced, or next in order | pass | Failed last time. Show everything now says both numbers can be changed |
| 12. Works without colour | pass | Kept |
| 13. Contrast inside the drawing | pass | Kept |
| 14. 320 pixels wide | pass | Rechecked with 12 values, while walking, in the error, and with less and more open |
| 15. Reduced motion | pass | Rechecked. Nothing moves |
| 16. Long movement and flashing | pass | Kept |
| 17. No time limit | pass | Kept |
| 18. Mistakes can be undone | pass | Kept |

**As a learner:** kept: the gate sways, one short line says to drag it, and the aha is visible without reading: dots fill up to the gate and never land on it. Each wrong idea in the brief is contradicted by the picture, most clearly when the end moves and the dots stay put. Nothing is scored or held back for a right answer, and each name arrives after the thing it names.

**Embedded:** Tested again in a light page at 1,100 pixels wide and a dark page at 390, using the standard embed script. The frame fitted, grew when new things appeared, moved the text below, and matched the page. A light page on a device set to dark was checked in the second review.

**Events:** off. None reached the web page.

## Problems from the second review

Each was tried again the way it was found. "Confirmed fixed" means it no longer happens.

| Problem | Now |
| --- | --- |
| Show everything is silent for screen readers | Confirmed fixed, also when pressed straight after another change |
| The numbers are narrower to tap on a phone than the brief promises | Confirmed fixed. They are drawn as before, but answer a finger across about 44 pixels, and do not overlap |
| Pointing at the first dot does not light up its value | Confirmed fixed. Dragging that dot still works |
| The drawing shifts by 4 to 8 pixels as the values change | Confirmed fixed for values, at 320, 375 and 1,100 pixels wide. The shift for the error is listed above |

The 11 problems from the first review stay fixed. Two were only partly fixed at the second review, and both are in the list above. No new problem was traced to the fixes.

## Still needs a person

- [ ] The designer accepts or declines the arrow in row 13
- [ ] The designer approves the brief, which is still a draft
- [ ] Someone who knows the subject confirms the rules and wording
- [ ] Use it with a real screen reader (NVDA, JAWS, VoiceOver or TalkBack)
- [ ] Use it on a real phone or tablet, starting with dragging the gate
- [ ] Watch two or three learners use it. Say nothing, and note what they try first, what they say at the surprise, and where they stop
- [ ] Try it in Safari and Firefox. Only Chrome was used
