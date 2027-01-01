# Explorables

Four skills that help learning designers make explorables: interactives where learners change something, see what it does, and get the vocabulary afterwards. No scores, no right answers to get past.

| Step | Skill | Ask for it by saying | You get |
| --- | --- | --- | --- |
| 1, once per project | `explorable-setup` | "Set up this project for explorables" | A profile and a style file |
| 2 | `explorable-design` | "I want an explorable about for loops" | A short conversation, then a brief to correct |
| 3 | `explorable-build` | "Build this brief" | One HTML file, and the code to embed it |
| 4 | `explorable-review` | "Is this ready for learners?" | A report: ready, ready with exceptions, or not ready |

Step 1 is optional, and building runs the review for you.

## Where things go

```
explorables/
  profile.md                     learners, delivery, events, standard
  style.css                      colours and fonts
  explorables-embed.js           lets web pages embed explorables
  loops/
    set.md                       the plan for a set
    for-loop-brief.md
    for-loop-explorable.html     what learners see
    for-loop-review.md
```

## Examples

Download a page and open it in a browser to play with it.

| Explorable | Page | Brief | Review |
| --- | --- | --- | --- |
| Where does the loop stop? | [for loops](examples/for-loop-explorable.html) | [brief](skills/explorable-design/references/example-brief.md) | [review](examples/for-loop-review.md) |
| What happens on the way back? | [recursion](examples/recursion-explorable.html) | [brief](examples/recursion-brief.md) | [review](examples/recursion-review.md) |

Both are marked Ready, and each review still lists a few small open problems. We left those in on purpose, to show what a review finds and how it separates what must be fixed from what can wait.

## Using another AI tool

The skills follow the open Agent Skills format. Copy the folders inside `skills` to wherever your tool looks for skills. They refer to each other by name, so keep all four together.

## What it needs

- An AI tool that can read and write files.
- For the accessibility scan: Node 18 or later, and Chrome, Edge or Chromium. The tool that tries real touch and key input needs Node 22. Without Node, the review explains how to do it in a browser.

Learners need only a current browser.

## What the review can and cannot tell you

It checks against WCAG 2.2 AA. Scans find only some accessibility problems, so each report also lists what still needs a person, such as trying a real screen reader. A passing report is not a statement of legal compliance.

## Licence

[MIT](LICENSE), copyright 2027 Shane White. Use it, change it and share it, and keep the licence with any copy of the plugin.

**What you build is yours.** Explorables made with these skills contain code from the starter file and use the embed script. You may use, change, share or sell them, including that code, without adding any notice or credit.

## Included software

[axe-core](https://github.com/dequelabs/axe-core) by Deque Systems, under the Mozilla Public License 2.0. It is used only for scanning and is never added to your explorables. Its licence is beside it in `skills/explorable-review/assets`.

## Installing

In Claude Code, with access to this repository:

```
/plugin marketplace add shane-white/explorables-skills
/plugin install explorables@explorables
```

Or run `python scripts/package.py` and give someone the `explorables.plugin` file it makes.

## Working on the plugin

| Folder | Holds |
| --- | --- |
| `skills` | The four skills. `evals` folders hold test prompts and are left out of packages |
| `examples` | Two explorables to open and play with |
| `scripts` | Packaging |

After changing `skills/explorable-build/assets/starter.html`, bring the built pages up to date and scan them:

```
node skills/explorable-build/scripts/update-kit.mjs skills/explorable-build/references/example-for-loop.html examples/for-loop-explorable.html examples/recursion-explorable.html
node skills/explorable-review/scripts/scan.mjs examples/recursion-explorable.html
```
