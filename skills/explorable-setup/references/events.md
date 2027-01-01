# Choosing events

Events tell the team what learners did. They are for understanding exploration, so they never say whether a learner was right, and nothing in an explorable depends on them.

## How they travel

An explorable sends nothing over the network. It tells the page it sits in, and that page passes the event to the analytics it already uses. So the explorable holds no keys, and the page stays in charge of consent and of who the learner is.

With Segment, the embed script calls `analytics.track(name, properties)` on the page. Any other tool can listen for the same events. With a plain `iframe` and no script, no events are received unless the page's developer adds a listener.

## Ask, in this order

1. **What do you want to find out?** "Do people try a negative step?" leads to useful events. "Track everything" leads to data nobody reads. Offer examples: do people get past the first control, which controls do they never touch, do they reach the surprising cases, do they use the invitations?
2. **Do you have naming rules?** Ask for two or three real event names from their current tracking, and copy the pattern exactly, including capitals, spaces and property names.
3. **Which moments?** Suggest the fewest that answer the question.

| Moment | When it happens | Comes with |
| --- | --- | --- |
| `opened` | The explorable loads | |
| `started` | The learner first touches any control | |
| `changed` | A control settles on a new value | `control`, `value`, `how` (drag, key, tap or input) |
| `pressed` | A button is pressed | `button` |
| Your own | Something specific to one explorable, such as "first saw the loop run zero times" | Whatever you choose |

Moments of the designer's own are defined in words in the profile if they apply everywhere, or in the brief if they belong to one explorable. The build skill puts them in the code.

## Keep out

Names, emails, account numbers and anything a learner types. Page analytics may already attach an identity to each event, so mention that to the designer if learners are children or the organisation has rules about learner data.

## Write it down

Fill the table in the profile with exact names and properties, as in this example:

| When | Event name | Properties |
| --- | --- | --- |
| `started` | `Explorable Started` | |
| `changed` | `Explorable Control Changed` | `control`, `value`, `how` |
| First sees an empty result | `Explorable Empty Result Seen` | `settings`, the values at that moment |

**Sent with every event:** `explorable`, the file's name.
