# Where does the loop stop?: design brief

*Example for the skill. The request was: "I want to create an explorable for students learning for loops. I'm imagining a for loop template with pieces that you can change with interactions: the start and end index, the step amount, and a visualization that goes along with it that updates as inputs change." The conversation that led to this brief is in [example-conversation.md](example-conversation.md).*

**Set:** on its own
**Status:** Approved, 1 January 2027

# Part 1: For you to correct

**The aha:** The loop keeps jumping by the step, and stops before a jump would reach or pass the end.

**Learners:** New to loops, and have seen variables and simple lines of code

**Setting:** Used alone in a browser for about ten minutes, on a laptop or tablet

## What we agreed

- **Language:** Python, so the loop is written with `range`.
- **Unlocking:** the three pieces arrive one at a time, end, then step, then start, with a "show everything" link. This makes it clear which piece caused which change.
- **What learners get wrong:** they expect the loop to include the end number, and expect a loop to always run.

## What it looks like

![Sketch of the loop after end has been dragged to 6 with a step of 2](example-sketch.svg)

One line of code sits above a number line. The end is drawn as a gate standing on its number. Each value of `i` leaves a numbered dot, joined by arcs showing the jumps. The jump that would have come next is a dashed arc stopping at the gate, so the reason for stopping is visible.

Start, end and step each keep one colour in the code and on the number line, and gain a label once named. Pointing at a dot highlights that value in the readout.

## How it plays

1. The gate sways once beside the line "Drag the gate." Learners move it and dots appear or vanish, but never on the gate itself.
2. Step unlocks. Bigger jumps mean fewer dots, and some ends stop making a difference.
3. Start unlocks. Dragging it onto or past the gate leaves no dots: the loop ran 0 times.
4. Learners try a step of 0 and see Python's own error, or put start above the end with a negative step and see the loop count down.
5. Each piece is named after learners have seen what it does. Four invitations then send them exploring.

At any point they can walk back and forward through the loop, one run at a time.

**Wrong ideas it should expose** (the first and fourth are yours; the rest are guesses, please correct)

| A learner might think | What would show them otherwise |
| --- | --- |
| The loop includes the end number | Opening view: the gate is on 5 and the last dot is on 4 |
| Moving the end always changes the loop | With step 2, drag end from 5 to 6: the dots stay the same |
| Step only changes the spacing | Drag step from 1 to 2: five dots become three |
| A loop always runs at least once | Drag start onto the end: no dots |
| The loop counts down by itself if start is bigger | Drag start past the end with step 1: no dots |

**Invitations** (offered once all three numbers are live):

| Invitation | One way to do it |
| --- | --- |
| Land on exactly four numbers. Can you find a very different way? | `range(0, 4, 1)`, then `range(0, 12, 3)` |
| Move the end without changing any dots. | `range(0, 5, 2)` to `range(0, 6, 2)` |
| Make a loop that never runs. | `range(5, 5, 1)` |
| Count down from 10 to 1. | `range(10, 0, -1)` |

## Assumptions

- The step can go negative, because counting down is a good test of the aha.
- The number line runs from 0 to 12 so every dot stays readable.
- The loop starts at `range(0, 5, 1)`.
- The end is shown as a gate, and values of `i` as landings.
- Unlocked controls stay unlocked after a reset.

# Part 2: For the build

## Rules it must obey

- The loop follows Python's `range(start, end, step)`.
- With a positive step, it lands on each value below the end. With a negative step, it lands on each value above the end.
- The end is never landed on.
- If the first landing is already at or past the end, the loop runs 0 times. This is not an error.
- A step of 0 makes Python raise `ValueError: range() arg 3 must not be zero`.

**Checked by:** running Python on all 1,521 combinations the controls allow. No loop ran more than 12 times, landed outside 0 to 12, or landed on its end.

**Simplified on purpose:** whole numbers only, and the body of the loop only marks the number line.

## Controls

| Control and its on-screen label | How it is operated | Range | Starts at | What it changes | Available |
| --- | --- | --- | --- | --- | --- |
| End, no label until named | Drag the number in the code, or drag the gate | 0 to 12, by 1 | 5 | Where the gate stands | From the start |
| Step, no label until named | Drag the number in the code | -4 to 4, by 1 | 1 | Length and direction of each jump | After end has been changed |
| Start, no label until named | Drag the number in the code, or drag the first dot | 0 to 12, by 1 | 0 | Where the jumping begins | After step has been changed |
| Walk through, "Back" and "Forward" | Back and forward buttons | One iteration at a time | Finished loop | Which iteration is highlighted | From the start |
| Reset, "Reset" | Button | n/a | n/a | Returns numbers to 0, 5, 1 | After any change |

The dots update while the learner drags. Step passes through 0 on its way to negative numbers, so the error in row 9 appears only when the learner pauses there. "Show everything" makes all controls available at once.

## Behaviour map

| # | Starting point | Learner does | Learner sees | Learner can notice |
| --- | --- | --- | --- | --- |
| 1 | Opening view, `range(0, 5, 1)` | Nothing yet | Dots on 0 to 4, gate on 5, dashed arc stopping at the gate | There is no dot at the gate |
| 2 | Row 1 | Drags end to 6 | Gate moves to 6, one new dot on 5 | Moving the gate made room for one more |
| 3 | Row 1 | Drags end to 12 | Dots on 0 to 11 | Still no dot at the gate |
| 4 | Row 1 | Drags end to 0 | No dots; a hollow dot at 0 behind the gate; "ran 0 times" | A loop can run zero times |
| 5 | Row 1 | Walks back, then forward | One dot and its value of `i` highlighted at a time; at the last, the dashed arc pulses once | Each run has one value of `i`, and the next jump is what stops it |
| 6 | Row 1 | Drags step to 2 | Dots on 0, 2, 4; dashed arc from 4 meets the gate at 5 | Fewer runs as well as wider gaps |
| 7 | Row 6 | Drags end to 6 | Gate moves; dots stay on 0, 2, 4 | Different ends can give the same loop |
| 8 | Row 1 | Drags step to 4 | Dots on 0 and 4 | Big jumps mean few runs |
| 9 | Row 1 | Drags step to 0 | Dots disappear; Python's error appears under the code with "A step of 0 never moves" | Python refuses a loop that cannot get anywhere |
| 10 | Row 1 | Drags step to -1 or as far as -4 | No dots; hollow dot at 0 and an arrow pointing away from the gate; "ran 0 times" | Jumping away from the end gives nothing |
| 11 | Row 1 | Drags start to 3 | Dots on 3 and 4 | Start is included, unlike end |
| 12 | Row 1 | Drags start to 5 | No dots; hollow dot at the gate; "ran 0 times" | Starting at the end leaves nowhere to go |
| 13 | Row 1 | Drags start to 12 | No dots; hollow dot at 12, already past the gate, and an arrow pointing away from it; "ran 0 times" | The loop does not turn round by itself |
| 14 | Start 10, end 0, step 1 | Drags step to -1 | Dots on 10 down to 1, gate on 0 | The end is left out when counting down too |
| 15 | Any | Presses reset | Row 1, with unlocked controls still available | It is safe to try anything |

## Names, once seen

| Term | Appears after row | Wording |
| --- | --- | --- |
| end | 2 or 3 | "This is the loop's **end**. It never lands there." |
| iteration | 5 | "Each run of the loop is one **iteration**." |
| step | 6 or 8 | "The size of each jump is the **step**." |
| start | 11 | "The loop lands on its **start** first." |

## Access

| Control | By keys | By tapping, without dragging | What a screen reader says after a change |
| --- | --- | --- | --- |
| Each number | Arrow keys, Home and End | Tap the number for less and more buttons | "range 0, 6, 1. Ran 6 times: 0, 1, 2, 3, 4, 5." |
| Gate, first dot | The matching number | The matching number | The same |
| Back, Forward | Enter or Space | Tap | "Run 5 of 5. i is 4." |
| Reset, Show everything | Enter or Space | Tap | The new loop, as above |

- The gate, filled dots, hollow dots and dashed arc differ in shape as well as colour.
- Touch targets are at least 44 pixels, and vertical scrolling still works beside the number line.
- With reduced motion, the gate does not sway and the arc does not pulse.

## Events

None.
