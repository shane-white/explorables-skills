# Example: the conversation before the brief

This is the conversation behind [example-brief.md](example-brief.md). Match its shape and length, and take the content from your own designer's request.

## The request

> I want to create an explorable for students learning for loops. I'm imagining a for loop template with pieces that you can change with interactions: the start and end index, the step amount, and a visualization that goes along with it that updates as inputs change.

## First reply: play it back and agree the aha

> Here's what I understand. Your students are learning for loops. They'll see one loop written out, change its start, end and step directly in the code, and watch a picture of the loop change as they do.
>
> You didn't say, but I'm picturing complete beginners working alone in a browser for about ten minutes, and a number line that shows each value the loop lands on.
>
> The aha could be one of these:
>
> 1. **"The loop keeps jumping by the step, and stops before a jump would reach or pass the end."** I recommend this one, because it needs all three of your controls.
> 2. **"The same lines run again each time, with a different value of `i`."** This would put the body of the loop at the centre, and start, end and step would matter less.
>
> Have I understood what you want to make, and is the first aha the one you're after?

## The designer replies

> Yes, that's right, and the first one.

## Second reply: ask what is still open

> Great, I'll design around the loop stopping before the end. Three things would change the design:
>
> 1. **Which language do they use?** I'd go with Python. JavaScript puts the comparison in the loop itself (`i < 5` or `i <= 5`), which would need its own control.
> 2. **Should the three pieces unlock one at a time?** I'd say yes, end, then step, then start, with a "show everything" link. You described all three as changeable, and unlocking shows which piece caused which change. If they've met `range` before, I'd start with everything live.
> 3. **What do your students usually get wrong here?** My guesses are that the loop includes the end number, and that changing the end always changes the loop.
>
> If you're happy with all of that, say "go with your recommendations" and I'll draft the brief.

## The designer replies

> Go with your recommendations. On 3, yes to the first one. They also expect a loop to always run at least once.

The brief starts here.
