---
name: explorable-build
description: Builds a working explorable (an interactive that teaches through open exploration) from an agreed design brief, as one HTML file that opens in any browser, and checks it against every row of the brief. Use when a learning designer has an explorable brief and wants it built, or wants changes to an explorable built this way. If there is no brief yet, use explorable-design first. Not for quizzes, tests or graded exercises.
metadata:
  version: "0.4"
---

# Explorable build

Turn an agreed brief into one HTML file that a learner can open and play with. The brief is the contract: the finished page does what each row of its behaviour map says, and any difference is reported to the designer in plain words.

The designer may not read code. Talk to them about what learners do and see. Ask them only about choices that change that.

What comes out is **one self-contained file**: no libraries, downloads, accounts or saved data, so it works offline and can be embedded in any web page. It sends nothing over the network. If the project wants analytics, the page it is embedded in does the sending. Like the brief, it has no scores or marks, and nothing waits for a right answer.

## 1. Read the brief

Read all of it, look at the sketch, and check the status line.

- **Approved:** go on.
- **Draft:** ask whether they are happy for it to be built as it stands. A direct request to build this brief is a yes; note it in the status line.
- **No brief:** use the explorable-design skill. If you don't have it, agree the aha, the controls and what each one shows before building.

Read `explorables/profile.md` too, if the project has one. It decides the look, where the page will be embedded, and any events to report. [references/embedding.md](references/embedding.md) says what to do with each. Without a profile, use the starter's own look, follow the reader's light or dark setting, and send no events.

Check the brief's Access section covers keys, tapping and listening for every control. Fill any gap with the kit's way of doing it, and add it to your list.

Then look for trouble: rows that contradict each other or the rules, controls with a setting no row or rule covers, and invitations that cannot be done. Settle small gaps in the way that best serves the aha, and keep a list of them. Ask the designer only when the answer would change what a learner notices.

Done when you can say what the screen shows for every setting the controls allow.

## 2. Build the model and prove it

Copy [assets/starter.html](assets/starter.html) to `<topic>-explorable.html` beside the brief. It is a small working explorable with marked parts to keep and to replace.

Write the model first: plain functions that take the settings and return everything the screen will show, with no access to the page. Keeping the truth separate is what lets you test it without clicking.

Test the model against the source of truth the brief names, for every setting the controls allow, or a fine sweep if they are continuous. Compare it with something independent, such as the real programming language, a published table, or the formula worked a different way. Comparing it with a copy of itself proves nothing.

Keep test scripts and screenshots in a temporary folder, so the designer's folder holds only the brief, the sketch and the page.

Done when there are no mismatches. If you had no way to run it, work the boundary cases by hand and say so in the hand-over.

## 3. Build the screen

Read [references/patterns.md](references/patterns.md) for the controls and visuals you need. For a complete build from a brief, see [references/example-for-loop.html](references/example-for-loop.html); borrow how it works, and take the look from your own brief's sketch.

- **Draw everything from the state.** One `render` function sets the whole screen, so two views of the same thing cannot disagree.
- **Respond while the learner drags**, not after. Seeing cause and effect move together is the teaching.
- **Put the visual first.** It should be the largest thing on the page, and visible together with its controls without scrolling on a laptop.
- **Keep words few.** Use the brief's opening line, labels and names as written, and add no explanation of your own. If the screen seems to need it, that is a finding for the designer.
- **One colour per idea**, the same everywhere it appears, including in the opening line, with a shape or label as well.
- **Keep the page still.** Leave room for things that arrive later, and bring in new controls only after the learner lets go.

## 4. Check every row

Write one check per behaviour map row in the `checks` part of the page. Each check works the real controls, by drag or key, and looks at what is on the screen. Take the expected values from the brief; if they come from your model, the check can only agree with itself. Add a check for each invitation's worked answer and for anything the Access section promises.

List the page's busiest moments in `SCENES`, so the accessibility scan sees more than the opening view. Add a check for each event the profile names.

Run them by opening the page with `#check` on the end of its address. [references/checking.md](references/checking.md) has commands that run them and take screenshots without opening a window. Then break the model on purpose once and confirm that checks fail, and put it back.

Done when every row has a check and all of them pass.

## 5. Look at it and play

Checks cannot see overlapping labels or a dull opening. If you can view the page, look at:

- the opening view, the aha moment, and the busiest and emptiest settings
- the same at phone width and in dark mode
- a slow drag from one end of each control to the other
- the whole page using only the keyboard, then only tapping, then dragging with a finger on a touch screen or with touch emulated
- the page embedded the way the profile says, if it will be

Then play it as a learner who holds each wrong idea in the brief. Does the screen contradict them without their reading anything? Fix what falls short. Compare the opening and aha moments with the sketch.

If you cannot view it, say so in the hand-over and tell the designer what to look at.

## 6. Review

Use the explorable-review skill. It scans for accessibility problems and decides whether the page is ready. Fix what it finds and run it again. If you don't have that skill, tell the designer the page has not been reviewed for accessibility.

Done when the verdict is Ready, or the designer has seen what stands in the way.

## 7. Hand over

Before you write, go down the behaviour map and compare it with what the page really does, using what you saw in steps 4 to 6.

Then tell the designer, briefly:

- where the file is, and to open it and **play for two minutes before reading on**
- **differences from the brief**, each in one sentence, including gaps you settled yourself ("The brief didn't say what happens when both sliders are at 0. I left the screen empty.")
- the review's verdict, and what still needs a person
- what to paste into their page to embed it

Leave out how the code works unless they ask.

## 8. Revise

Designers often report a feeling: "the start is flat", "it's fussy". Find the moment they mean, say what you think causes it, and offer one change.

When a change alters what learners do or see, update the brief, the page and the check for that row together, so the brief stays true. Then run all the checks and the review again, since a fix in one place often moves something elsewhere.

**Updating older explorables.** Each page carries a copy of the kit, so improvements to the starter do not reach pages already built. `node scripts/update-kit.mjs --list <pages>` says which are behind. Without `--list` it brings them up to date, leaving each page's topic, screen and checks alone, and `--style <style.css>` also applies a new house style. Run the checks and review on every page it changes. Without Node, copy the `kit-head`, `kit-styles` and `kit` blocks across by hand.
