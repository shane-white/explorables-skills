# What happens on the way back?: design brief

**Status:** Approved for build, 29 December 2026 (the designer asked for it to be built as it stands, with the recommended answers to the questions below)
**Set:** on its own

# Part 1: For you to correct

**The aha:** Each call waits for a smaller copy of itself to finish, then carries on from where it stopped.

**Learners:** High schoolers who can read a short function with a parameter, and are new to recursion

**Setting:** Used alone or in pairs in a browser for 10 to 15 minutes, on a laptop or tablet

## What we agreed

These were the questions in the first version. The designer took the recommended answers, as the status says.

- **Have your learners written functions with a parameter?** Yes. If not, or if this is for a maths class, I would drop the code and use a drawing that contains smaller copies of itself.
- **Is waiting and carrying on the right idea to centre on?** Yes, because it is easy to miss when recursion is only described as "a function that calls itself". The alternative, how answers are passed back up as in factorial, would suit a follow-on.
- **Which language do they use?** Python. Another language changes the code on screen and what happens when the calls never stop.

## What it looks like

![Sketch: the print line has been dragged below the call, so the output reads 1, 2, 3](recursion-sketch.svg)

Below a tiny function, each call is a bar running from its start to its finish. The striped stretch is a call waiting for the smaller one below it. Each printed number is a dot on the bar that printed it, and drops down into the output.

`print(n)` is a tile that learners can move. Above the call, its dots sit on the left of the bars. Below the call, they sit on the right, after the wait.

## How it plays

1. The page shows `dive(3)` printing 3, 2, 1, and the line "Drag the orange line below `dive(n - 1)`." Learners drag it. The dots cross the waiting stretch and the output becomes 1, 2, 3.
2. They walk through the run one moment at a time. Calls pile up waiting, the smallest one stops, and the others wake in reverse order.
3. The starting number unlocks. Bigger means a deeper pile.
4. A spare `print(n)` unlocks. With one on each side of the call, the output reads 3, 2, 1, 1, 2, 3.
5. The line `if n == 0: return` can now be crossed out. Calls start and start, none finishes, and Python gives up.
6. Each idea is named once seen, and four invitations follow.

**Wrong ideas it should expose** (guesses, please correct)

| A learner might think | What would show them otherwise |
| --- | --- |
| Lines below the call never run | Drag the print line below: all three numbers still print |
| Reaching 0 ends everything at once | Walk past `n = 0`: three more calls wake up and finish |
| It is a loop with one `n` that keeps changing | Print below the call: 1, 2, 3 appears, so each call kept its own `n` |
| The stop line is optional | Cross it out: no call ever finishes |

**Invitations** (offered once everything is unlocked):

| Invitation | One way to do it |
| --- | --- |
| Make the output read the same forwards and backwards. Can you find another way? | A print line on both sides; or start at 1 with a single print line |
| Get exactly six calls waiting at the same time. | Start at 6 and walk to where `n = 0` starts |
| Print 1 up to 5, even though the function counts down. | Start at 5, print line below the call |
| Start hundreds of calls without printing anything. | Cross out the stop line, print line below the call |

## Assumptions

- Learners meet one function, `dive`, which prints numbers and returns nothing.
- Starting numbers run from 0 to 6, so every bar stays readable.
- Tools unlock one at a time, whatever the learner did, with a "show everything" link.
- Words such as "function" and "call" are already familiar.
- Negative starting numbers, which skip past the stop line, are left out.
- There is no score, and nothing is saved.

# Part 2: For the build

## Rules it must obey

The full function, with both print slots filled:

```python
def dive(n):
    if n == 0: return
    print(n)      # slot above the call
    dive(n - 1)
    print(n)      # slot below the call
```

- Each slot is either filled or empty, giving four arrangements.
- **With the stop line on,** the run is a list of moments, one chart column each, in this order:
  1. For each value from the starting number down to 1: start, then print if the slot above is filled.
  2. For `n = 0`: start, then finish. It never prints.
  3. For each value from 1 up to the starting number: print if the slot below is filled, then finish.
- A starting number of N gives N + 1 calls and 2(N + 1) + N × (filled slots) moments. The longest run is 26.
- A bar covers its call's start to its finish. The striped part covers every column in which a smaller call is running.
- A starting number of 0 gives one call that stops at once and prints nothing.
- **With the stop line crossed out,** `n` passes 0 and carries on into negative numbers. No call finishes normally. Python stops with `RecursionError: maximum recursion depth exceeded`.
- In that case the slot above prints N, N − 1, N − 2 and so on until the error. The slot below never prints.

**Checked by:** running Python 3.9 on all 56 combinations of starting number, slots and stop line. With the stop line on, all 28 runs matched the moment order above exactly. With it off, all 28 raised `RecursionError` at Python's default limit of 1,000; those with the slot above filled printed 997 numbers first.

**Simplified on purpose:**

- Checking the stop line and making the call are not separate moments.
- With the stop line off, the chart draws eight calls and then skips to the error. The total is given as "about 1,000" because it varies with where Python runs. Some setups add words to the end of the error message.
- All columns are the same width, so bar length counts moments and not real time.

## Controls

| Control and its on-screen label | How it is operated | Range | Starts at | What it changes | Available |
| --- | --- | --- | --- | --- | --- |
| Print line, the tile `print(n)` | Drag to a slot, or press the tile and then a slot | Above the call, below the call; also the spare tray once it appears | Above | Which side of the wait the dots sit on | From the start |
| Walk through, "Back", "Forward" and a marker | Press the buttons, or drag the marker | One moment at a time | Last moment | Which moment is shown | From the start |
| Starting number, the number in `dive(3)` | Drag sideways, or arrow keys | 0 to 6, by 1 | 3 | Number of bars | After the print line is moved |
| Spare print line, "Spare" tray | As for the print line | Tray, above, below | Tray | Adds a second dot to each bar that prints | After the starting number is changed |
| Stop line, `if n == 0: return` | Press to cross out or restore | On, off | On | Whether the calls ever stop | After the spare line is placed |
| Reset, "Reset" | Button | n/a | n/a | Restores all starting settings | After any change |

- Each slot holds one tile. A tile dropped on a full slot or anywhere else slides back to where it came from.
- "Show everything" makes all controls available at once.
- Changing any setting redraws the chart and moves the marker to the last moment.
- **While walking,** moments up to the marker are drawn solid and later ones as dashed outlines in quieter colours that can still be read. The line of code now running is highlighted. Beside `dive(n - 1)`, "paused here" lists the `n` of every waiting call. Only output printed so far is shown.
- Columns shrink so the run fits the page, down to 24 pixels; below that, the chart scrolls sideways.
- The word "stops" in the sketch is a note for the reader of this brief. The page leaves the `n = 0` bar blank (the designer accepted this on 1 January 2027).

## Behaviour map

Unless stated, the stop line is on and the marker is at the last moment.

| # | Starting point | Learner does | Learner sees | Learner can notice |
| --- | --- | --- | --- | --- |
| 1 | Opening view: start 3, print above | Nothing yet | Four nested bars for `n` = 3, 2, 1, 0. Dots near the left of the top three, before the stripes. Output 3 2 1. The print tile sways once | The `n = 0` bar has no dot |
| 2 | Row 1 | Drags print below the call | Each dot slides along its own bar, across the stripes, to the right. Output re-forms as 1 2 3 | The same three calls print in the opposite order |
| 3 | Row 2 | Drags print back above | Dots slide back to the left. Output 3 2 1 | The side of the wait sets the order |
| 4 | Row 2 | Drags the marker to the first moment | Only `n = 3` has started; nothing is printed | Everything begins with one call |
| 5 | Row 4 | Presses Forward three times | Bars for 2, 1 and 0 open in turn. "Paused here: 3 2 1". Still no output | Three calls have started and none has finished |
| 6 | Row 5 | Presses Forward to the end | `n = 0` finishes. Then 1 prints and finishes, then 2, then 3, and "paused here" empties one number at a time | The last call to start is the first to finish, and each still has its own `n` |
| 7 | Row 6 | Presses Back | The same moments in reverse, with output removed | Any moment can be revisited |
| 8 | Row 1 | Walks from first moment to last | Output 3 2 1 is complete before `n = 0` starts. Then all four bars finish without printing | Calls still wake up and finish when there is nothing left to do |
| 9 | Row 2 | Changes start to 4 | A longer bar for `n = 4` wraps around the others. Output 1 2 3 4 | The run for 3 sits unchanged inside the run for 4 |
| 10 | Row 2 | Changes start to 6 | Seven nested bars. Output 1 2 3 4 5 6 | Bigger starts mean a deeper pile |
| 11 | Row 2 | Changes start to 0 | One short bar that starts and stops. Output says "nothing printed" | 0 needs no smaller call |
| 12 | Row 1 | Places the spare line below | Two dots on each of the top three bars, one each side of the stripes. Output 3 2 1 1 2 3 | Both dots on a bar show the same number |
| 13 | Row 1 | Moves the print line to the tray | Bars and stripes remain, without dots. "Nothing printed" | The calls happen whether or not they print |
| 14 | Row 1 | Drops a tile on a full slot or outside | The tile slides back; nothing else changes | Only the slots hold lines |
| 15 | Row 1 | Crosses out the stop line | Bars open for 3, 2, 1, 0, −1, −2, −3, −4, all fading off the right edge, then "…". Output 3 2 1 0 −1 −2 −3 −4 … The Python error appears, with "About 1,000 calls started. None finished." | 0 is now printed like any other number, and no bar has a right-hand end |
| 16 | Row 2 | Crosses out the stop line | Bars as in row 15, without dots. "Nothing printed", then the error and the same count | Every call is still waiting to reach its print line |
| 17 | Row 12 | Crosses out the stop line | As row 15: only the left-hand dots appear | The second half never comes |
| 18 | Row 13 | Crosses out the stop line | As row 16 | Printing is not what causes the error |
| 19 | Row 15 or 16 | Changes start to 0 to 6 | Eight bars counting down from the new start, then the same error | A smaller start does not help |
| 20 | Row 15 or 16 | Walks through | Bars open one at a time and "paused here" keeps growing. The last moment jumps to the error, and "paused here" reads "about 1,000" | The pile only grows |
| 21 | Row 15 or 16 | Restores the stop line | Every bar gains its right-hand end again, and dots and output return as they were before | One line lets every call finish |
| 22 | Any | Presses Reset | Row 1, with unlocked controls still available | It is safe to try anything |

## Names, once seen

| Term | Appears after row | Wording |
| --- | --- | --- |
| recursion | 2 | "`dive` calls a smaller `dive`. A function calling itself is **recursion**." |
| call stack | 6 | "The pile of paused calls is the **call stack**." |
| base case | 15 or 16 | "The line you crossed out is the **base case**: the one that needs no smaller call." |

## Access

| Control | By keys | By tapping, without dragging | What a screen reader says after a change |
| --- | --- | --- | --- |
| Print line and spare print line | Up and Down move the focused tile between the slots and tray, skipping full ones | Tap the tile, then a slot or the tray | "dive 3, print below the call. 4 calls. Printed 1, 2, 3." |
| Starting number | Left and Right | Tap the number for less and more buttons | The same, with the new number |
| Back, Forward | Enter or Space | Tap | The moment and the pile, such as "n is 1, prints 1. Paused: 3, 2." |
| Marker | Left and Right | Tap Back or Forward | The same as Back and Forward |
| Stop line | Space or Enter | Tap | Crossed out: the count and the error, as in "About 1,000 calls started. None finished. RecursionError: maximum recursion depth exceeded." Restored: the run, as for the print line |
| Reset, Show everything | Enter or Space | Tap | The run, as for the print line |

- Announcements wait until a change settles.
- Touch targets are at least 44 pixels.
- **Without colour:** waiting is striped and labelled where there is room, dots carry their number, the stop line is struck through, and unfinished bars have no right-hand end.
- **Reduced motion:** the tile does not sway, and dots jump instead of sliding.

## Events

None.
