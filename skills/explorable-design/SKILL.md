---
name: explorable-design
description: Turns a learning designer's idea for an explorable (an interactive that teaches through open exploration) into a short, editable design brief, by first agreeing the goal with them in conversation, before any code is written. Use when someone wants to plan, design or create an explorable, interactive explanation, simulation, manipulable diagram or "play with it" activity for learners, including when they ask to build one and no approved brief exists yet. Not for quizzes, tests or graded exercises.
metadata:
  version: "0.4"
---

# Explorable design

Agree the goal with the designer in a short conversation, then produce a design brief in two parts: one a learning designer can read and correct in about three minutes, and one a builder can follow without guessing. A wrong assumption costs one sentence to fix in conversation, a rewrite once it is in the brief, and a rebuild after that.

The conversation is two short exchanges: play the request back and agree the aha (step 1), then ask what is still open (step 2). The brief starts after the second reply.

The designer is the expert on their learners and their subject. Keep every choice they made. Ask about the gaps that would change the design, fill the rest yourself, and show which parts you filled.

An explorable lets learners **act, see and then name**: they change something, see what it does, and get the vocabulary afterwards. Its feedback is the behaviour of the thing itself, so it carries no scores or marks, and learners never need a right answer to go further.

## Before you start

Look for `explorables/profile.md` in the project. It holds what has already been agreed.

- **Learners:** use the most specific description there is: what the designer just said, then the set's page, then the profile. If the profile says to ask for each explorable, ask in your first reply, after the aha. If it says each set, ask when the set is planned.
- **Delivery and events:** design for the width and setting it names, and for the events it lists.

If there is no profile, carry on, and mention once in the hand-over that the explorable-setup skill can save these answers for next time.

If they want several explorables, or the idea holds several ahas, read [references/sets.md](references/sets.md) and plan the set first.

## 1. Play it back and agree the aha

Your first reply is a message to the designer, short enough to read in under a minute. [references/example-conversation.md](references/example-conversation.md) shows the tone and length. It has two parts:

- **The paraphrase.** In two to four sentences of your own words, say who the learners are, what they will do and what they will see change. Keep what the designer told you separate from what you are inferring ("You didn't say, but I'm picturing..."), so a wrong inference is easy to spot.
- **The aha.** Write the one thing the learner should realise, as a sentence they could say after playing. "Understands loops" is a topic. "The loop stops before it reaches the end number" is an aha. If the request could lead to different ahas, offer two or three, say which you recommend and how the choice would change the explorable. If the designer already gave one, put it in a learner's words.

End by asking whether you have understood the request and whether that is the right aha. Then stop and wait for the reply. Hold the other questions for step 2, because the right ones depend on the aha.

If the reply changes the aha or the picture, play the new version back in a sentence or two. When the correction is clear, do that at the top of step 2's message; when you are still unsure, wait for another reply. If the designer wants two ahas, agree which one this explorable is for and offer the other as a follow-on.

Done when the designer has confirmed or corrected both the paraphrase and the aha.

## 2. Ask what is still open

Think ahead through steps 3 to 7, far enough to find the choices the designer should make. A gap becomes a question only when a different answer would change the design, such as which programming language's rules apply, or whether to depart from something the designer described. Every other gap gets your best default, listed later under assumptions.

Ask the three or fewer that matter most, together in one message. Give each a recommended answer and say what a different answer would change, so that "go with your recommendations" is a complete reply. Unless the designer has already told you, use one of them to ask what learners usually get wrong here, offering your own guesses to react to. Experienced designers know this from watching learners, and you do not.

If your tool has a way to ask questions with options to pick from, use it. Otherwise number the questions in your message. Then stop and wait again.

Follow up on an answer only if it is unclear or raises a new choice that would change the design. If nothing is open, say so and go on to the brief.

Done when every gap is either answered or a default.

**When to skip ahead.** If the designer asks you to just draft it, or nobody can reply, go on with your recommended answers and mark each as "not confirmed" in the brief.

## 3. Work out what the aha needs

- **Relationships:** what affects what, in plain statements. Leave out any that the aha does not need.
- **Likely wrong ideas:** what a learner might believe instead, and what they could do in the explorable that would make it visibly fail. Start from the ones the designer gave you, and mark any you added as your guesses.

Done when each wrong idea has an action that exposes it.

## 4. Pin down the truth

Write the exact rules the explorable must obey, including what happens at boundaries, at zero, in reverse, and with values that make no sense. A small error here teaches the wrong model convincingly.

Check the rules against the real thing: run the code, work the formula through, or consult a reliable source. Record how you checked. Mark any rule you could not check as unverified, and list every deliberate simplification.

Done when you can predict what the learner sees for every setting the controls allow.

## 5. Design the interaction

Read [references/moves.md](references/moves.md) and choose the few moves that suit this aha.

- **Representation:** choose one main visual in which the aha is visible as a shape, position, count or motion. Say how it links to any code, formula or text beside it.
- **Controls:** each control should change something the aha depends on. Give each a range that includes the interesting boundaries, and starting values that show a clear, ordinary case.
- **Access:** every control needs a way to work it by keys, by tapping without dragging, and by listening. A dragged shape needs a number, slider or button that does the same. If a control cannot have all three, choose a different control.
- **Order:** decide whether controls arrive one at a time or are all live from the start. One at a time isolates each effect; all live gives more freedom and suits learners who know the parts already. Controls that arrive later unlock through use, whatever the learner did, and a "show everything" link skips the wait. If this departs from what the designer described, it belongs in the questions in step 2.

Done when removing any control or visual would lose something the aha needs, and the Access table in the brief has no gaps.

## 6. Write the behaviour map

The behaviour map is the contract for the build. Each row says: from this starting point, the learner does this, sees this, and can notice this.

Cover:

- the opening view, before anyone touches anything
- the first change to each control
- both ends of each control's range
- every likely wrong idea from step 3
- every boundary or nonsense case from step 4
- reset

For a continuous control, write a row per kind of behaviour, such as "floats", "balances" and "sinks", instead of one per value.

"What they see" describes the screen exactly enough for two builders to make the same thing. "What they can notice" must be visible in that response. If it only appears in explanatory text, redesign the response.

Done when every item in the list above has a row.

## 7. Shape the path

- **Opening:** something to do within a few seconds, with at most one line of text.
- **Naming:** for each term, the row in the behaviour map after which it appears. Until then, labels on screen use everyday words, such as "Swings per second" before "frequency".
- **Invitations:** two to four open prompts, offered once the controls they need are available, that send learners somewhere revealing. Prefer ones with several answers, such as "find another way to land on exactly four". The learner can judge the result by looking. Where the idea helps people make decisions, let one invitation ask for a choice that depends on judgement, such as "The town can afford one flood wall. How high would you build it?"

Work out at least one way to satisfy each invitation using the controls and ranges you chose.

## 8. Write and check the brief

Copy the structure of [assets/brief-template.md](assets/brief-template.md). For the expected level of detail, see [references/example-brief.md](references/example-brief.md). Save the brief as `<topic>-brief.md` if you can write files, in `explorables/`, or its set's folder, if the project has one; otherwise give it in full in your reply.

**Part 1 is for the designer.** Keep it under 700 words. It holds what they are best placed to judge: the aha, what you agreed, the picture, how it plays, the wrong ideas, the invitations and your assumptions.

**Part 2 is for the build.** It holds the rules, controls, behaviour map, names and access. Keep it exact, and give each fact one home: point to a behaviour map row instead of describing it again.

**Draw the screen.** Designers react to a picture faster than to a description. Show the moment the aha is visible, with real values from step 4. If you can write files, save it as `<topic>-sketch.svg`, link it from Part 1, and look at it rendered if you have a way to. Otherwise use a text sketch.

Before handing over, try to break the brief:

- Follow the behaviour map as a learner who holds each wrong idea. Do they see it fail?
- Set every control to its worst combination, and sweep each one across its range. Is every result defined, including the ones passed through on the way?
- Cover the explanatory text. Is the aha still visible?
- Reach the aha using only the Access table: once by keys, once by tapping, once by listening.
- Read Part 1 alone, as the designer. Could they picture the explorable and disagree with it? Does it match what they told you, and is every default you chose listed under assumptions?

Fix what fails. If drafting turns up a new choice that only the designer can make, ask it in the hand-over with your recommendation, and write the brief as if they accepted it.

## 9. Hand over

Reply with where the brief and sketch are, anything that departs from what you agreed, and any question that came up while drafting. If you skipped ahead, give the aha and the answers you assumed too, since nobody has confirmed them. Say that Part 1 is the part to read. Keep it short, since the brief holds the detail.

Then wait. Revise until the designer approves, carrying each change through every section it affects, and set the status to Approved only when they say so and the Access table is complete. Building starts after that. If they choose to skip approval, note it in the status line and proceed.
