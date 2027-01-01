---
name: explorable-setup
description: Sets up a project for making explorables (interactives that teach through open exploration) by agreeing the audience, visual style, where they will be embedded and which analytics events to send, and saving the answers for the other explorable skills to use. Use when someone is starting to make explorables, wants to set or change their default learners, brand or look, embedding, Segment or other event tracking, or accessibility standard for explorables, or has no explorables/profile.md yet and asks to set one up.
metadata:
  version: "0.1"
---

# Explorable setup

Agree, once, the choices that stay the same from one explorable to the next, and save them where every other explorable skill looks: an `explorables` folder in the project.

| File | Holds |
| --- | --- |
| `explorables/profile.md` | Audience, delivery, events, accessibility standard |
| `explorables/style.css` | Colours and fonts, light and dark |

The designer may not read code. Ask about learners, pages and what they want to find out, and do the translating yourself.

**If a profile already exists**, read it, ask what they want to change, and change only that. Then say which existing explorables the change affects, and offer to update them.

## 1. Look before asking

See what the project already tells you: existing explorables, a brand guide, a style sheet, pages the explorables will sit in, analytics code. Arrive with guesses to confirm.

## 2. Ask the four questions

Ask them together, each with a recommended answer, so "go with your recommendations" is a complete reply. If your tool has a way to ask questions with options, use it. Then stop and wait.

1. **Who are the learners, and how often does that change?** Ask who they are, what they already know and where they will use these. Then offer:
   - *Once:* every explorable is for these learners.
   - *Each set:* ask when a new set of related explorables starts.
   - *Each explorable:* ask every time.
2. **What should they look like?** A web page, a brand guide, a screenshot, a style sheet, or the plain default. Ask whether the pages they will sit in have a dark mode. If not, recommend light only, because a dark explorable on a light page looks broken.
3. **Where will they go?** A web page is supported today, in two ways: a `div` with a small script that grows the frame to fit, or a plain `iframe` for sites that strip scripts. Recommend the `div`. If they need an LMS package, LTI or anything else, record it under "Wanted later" and say it is not supported yet.
4. **Should they send analytics events?** Recommend none unless there is a question the events would answer. If yes, read [references/events.md](references/events.md).

The accessibility standard is WCAG 2.2 AA. State it instead of asking, and change it only if they name another.

Done when every question has an answer or an accepted recommendation. If nobody can reply, use your recommendations and mark each "not confirmed" in the profile.

## 3. Make the style file

Skip this for the plain default. Otherwise follow [references/style.md](references/style.md) to fill in a copy of [assets/style-template.css](assets/style-template.css).

Done when the designer has seen an explorable in the new style and approved it.

## 4. Save the profile

Fill in [assets/profile-template.md](assets/profile-template.md) as `explorables/profile.md`. Keep it under a page. Write what was decided and why, in the designer's words, since other people and other AI tools will read it later.

## 5. Hand over

Say what was saved and where, list anything not confirmed or wanted later, and say how to change it: ask for a change, or edit the file. Then offer the next step: describe a first explorable, or plan a set.
