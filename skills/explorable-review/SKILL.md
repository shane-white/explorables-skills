---
name: explorable-review
description: Reviews a built explorable (an interactive that teaches through open exploration) before learners see it. Runs an accessibility scan to WCAG 2.2 AA, compares what the page does with its design brief, plays it as a learner, tests it embedded, and writes a report that marks it ready or not ready. Use after building or changing an explorable, when someone asks whether one is ready, accessible or true to its brief, or to check a folder of explorables.
metadata:
  version: "0.3"
---

# Explorable review

Decide whether an explorable is ready for learners, and say exactly what that rests on. The report keeps three things apart: what a tool scanned, what you checked yourself, and what still needs a person. Blurring them is how inaccessible pages get called accessible.

Review as someone who did not build it. If you built it in this conversation and can hand the review to a fresh session or agent, suggest that, since a builder tends to see what they meant to make.

You need the page and its brief, but **leave the brief closed until step 2 tells you to open it**. Reading it first makes you see what it says. If you have already read it, say so in the report. Read `explorables/profile.md` too if there is one, for the audience, events, delivery and accessibility standard. Without a brief, do steps 1, 3, 4 and 5, and say that nobody can tell whether it does what was intended.

## 1. Scan

```
node <this skill>/scripts/scan.mjs <page.html>
```

It needs Node and an installed Chrome, Edge or Chromium. It runs the page's own checks and the accessibility rules on every scene the page lists, in light, dark and at 320 pixels wide. It also presses every button from every scene, to see whether focus is lost, new controls arrive unannounced, or the page grows wider than a phone. It ends with an error if anything failed.

It also reports colours the page named itself and shapes shown faintly. Decide for each whether a learner needs it: if so it must meet the contrast in the access check, and if it is only decoration, say so in the report.

If it cannot run, [references/by-hand.md](references/by-hand.md) covers the same ground with a browser tool. If you have neither, the explorable cannot be marked ready.

If the report says only the opening view was scanned, add a `SCENES` list to the page's checks block for its busiest moments and scan again. Do the same if a scene shows something a learner could never reach, or if no scene is part way through a walk.

## 2. Compare with the brief

1. With the brief still closed, open the page, or read its code if you cannot. Work every control across its range, and write your own list of what each does and what appears.
2. Then read the brief's behaviour map, rules, names and invitations.
3. List every difference in plain words, including things the page does that the brief never mentions.

Then look at the page's checks. Each behaviour map row should have one, and its expected values should come from the brief, not from the page's own model.

Try two or three settings the checks do not cover, and compare them with the source of truth the brief names.

Done when every row is marked matches, differs or not checked.

## 3. Check access by using it

The scan finds only part of what matters. Work through [references/access.md](references/access.md) and record a result for each line.

`node <this skill>/scripts/play.mjs <page.html> <steps>` uses the page with real touch, mouse and key input, and can show it in greys, in dark mode, with reduced motion, and as a screen reader meets it. It needs Node 22 or later. The steps are listed at the top of the file:

```
node play.mjs page.html --width 390 touch:#gate:120,0 wait:500 said
node play.mjs page.html key:Tab*3 focus key:Enter said shot:after.png
```

## 4. Play it as a learner

Play as someone from the profile's audience who holds each wrong idea in the brief.

- **Start:** is there something to do within a few seconds, without reading?
- **Aha:** cover the text. Is it still visible in what the picture does?
- **Wrong ideas:** does the page contradict each one without words?
- **Freedom:** is anything scored, marked, or locked until a right answer? Controls may unlock through use, whatever the learner did.
- **Names:** does each term arrive after the thing it names has been seen?
- **Words:** could any be removed?

Write findings as what a learner would experience: "After the first drag nothing invites a second."

## 5. Check delivery

Follow the profile. For a web page, put the explorable in a small test page the way it will be embedded, with text above and below. `play.mjs` does this with `--embed light` or `--embed dark`, then `frame` and `sent` say how the frame fits and which events arrived. Look at a wide and a phone width. Does the frame fit, and does the light or dark choice suit the page?

If events are on, listen for them in the test page, do each thing in the profile's table, and compare the names and properties exactly. Confirm nothing a learner types is sent.

## 6. Write the report

Fill in [assets/review-template.md](assets/review-template.md) as `<topic>-review.md` beside the brief, with one of these at the top:

| Verdict | When |
| --- | --- |
| **Ready** | The scan passed, no line of the access check failed, and every difference from the brief is fixed or accepted by the designer |
| **Ready with exceptions** | As above, except for accessibility problems that the person running this review has approved, each with a reason |
| **Not ready** | Anything else, including a scan that did not run |

**Exceptions.** Fix a problem before offering an exception. If it cannot be fixed now, say who it shuts out ("Someone using only a keyboard cannot move the gate") and ask whether they want to approve it. Record their name or role, their reason and the date. You cannot approve one yourself, and silence is not approval.

"Ready" means ready for the checks that need people, which the report lists. Never write that an explorable is fully accessible or compliant, since no scan can show that.

## 7. Hand over

Give the verdict first, then the problems in the order learners would feel them, each with a suggested fix. Point to the report for the rest. Offer to fix what you found. After any fix, run the scan again and update the report, because its result belongs to one version of the page.

For a folder of explorables, scan them all, then give one table: name, verdict, kit version and the worst problem. Offer to update any on an old kit version with the explorable-build skill.
