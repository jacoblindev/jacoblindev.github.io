---
title: "Skills are inflating. The fundamentals aren't."
description: AI changed how fast I get to an answer. It didn't change how I find out whether the answer is right, and that is the part I still have to get better at.
topic: Working with AI
---

# Skills are inflating. The fundamentals aren't.

In 2026 I started a new job, in a stack I had never shipped: Go, on AWS. I
worked with AI every day, and within about a month I had delivered a project
that, I'd guess, would have taken me at least three on my own.

By the middle of the year I had almost stopped writing code by hand.

In October, at v-conf Taiwan 2026, Ray gave a talk called 「打造 AI 無法取代的我」,
roughly *building a me that AI can't replace*. One slide summed up my year:

> 能力正在通膨\
> 知識正在廉價
>
> *Skills are inflating. Knowledge is getting cheap.*

Another slide named the worry underneath:

> 失業是別人決定的，失能是自己造成的。
>
> *Losing your job is decided by others. Losing your ability is something
> you do to yourself.*

([His slides](https://github.com/hsiangfeng/vue-2026-ai-ray) are public, in
Chinese. The English here is my translation.)

So what should I still be getting better at, and how? I don't have the whole
answer. What I have is a year of noticing what changed about the work, and
what didn't.

## What changed

I used to choose a tech stack by googling. I'd read post after post, compare
the pros and cons, and it could take days before I trusted an approach enough
to pick it. Now I ask the AI. It's the same question and the same comparison,
and it takes hours.

The code changed too. At the start of 2026 I still wrote some of it. Now I
write almost none, and my reviews have moved with it. I look at the design and
the behaviour more than at the lines: is this the right approach, does it do
what we agreed, does the logic hold.

That leaves more of my attention for architecture and system design.

## What didn't: switching viewpoints

How I look at a problem hasn't changed. When I was googling, I kept switching
my point of view, looking at the same problem from one side and then another
until I could see the best way to approach it. I do the same with AI, going
back and forth on a concept or a solution.

I think it matters more now. The AI answers the question I asked, from the
side I asked it. The answer looks right, and often it is, but only from that
one point of view. So I keep changing the viewpoint and asking again, and the
solution I end up with is more complete for it.

I think the habit comes from how I got here. I taught myself front end and
later moved to back end, but most of my work has been full-stack all along,
often from the design through to the deployment. So I've stood in more than
one of the places a problem can be seen from. An AI can play any of those
roles if you ask it to. But you have to know which one to ask for, and you
have to be able to judge what it says.

## What didn't: proving the answer

An answer still has to be proved. It's tempting to say googling was safer
here, because at least you could see where an answer came from. But blog posts
can be wrong, and plenty were right once and are outdated now. A source tells
you who said something, not whether it works.

The real check was building a small version and running it on my own machine.
I didn't do that for every answer I got from Google, but when I needed to be
sure, that was how. It still is with AI.

One morning in March, the small version was an API gateway feeding a queue,
with a little Go worker reading from it, all on my laptop in LocalStack, which
emulates AWS. It was there to answer one question: do these pieces connect the
way I've been told they do?

```mermaid
flowchart TB
    accTitle: From a question to something proved
    accDescr: A question used to go to Google and take days, and now goes to AI and takes hours. Either way, the same four steps follow: asking again from other viewpoints, a small version run locally, reviewing the design, and production.
    q["A question"] --> g["Before: google it, days"]
    q --> a["Now: ask the AI, hours"]
    g --> v["Look again from another viewpoint"]
    a --> v
    v --> s["Build a small version, run it locally"]
    s --> r["Review the design"]
    r --> p["Ship it to production"]
```

The top of that picture is new. The rest isn't, even if I didn't always go
through every step.

## Working isn't the same as right

A small version shows that something can work. It doesn't show that you should
build it.

I've [written before](/notes/webhooks-sync-or-queue/)
about the first webhook receiver I designed, a separate thing from the March demo. I
worked it out with an AI assistant over many sessions, and it had five parts,
the design most guides would give you. The design review cut it to two. My
version wasn't wrong. It answered a general question, and we had a specific
one. It was right from one point of view.

Running a small version wouldn't have told me that, and all my back and forth
with the AI hadn't either. There's a limit to how many viewpoints I can find
on my own. It took other people, looking at the same job from somewhere I
hadn't.

Then there's production. When a project ships and keeps doing what it was
built for, that is the best proof I have that what the AI and I talked through
was right, and not just convincing.

## How I'm trying to keep growing

I'm not sure I have a method. I have two habits, and a system I built because
the habits weren't enough.

**I ask why.** When the AI suggests an approach, I want to know why that one
and not the others. The approach finishes this job. The reason is the part I
can use on the next one.

**I ship.** Every project that reaches production is a stack I've proved, not
one I've only discussed.

**I keep what the job taught.** The AI starts every session having forgotten
the last one, and a few weeks later I've forgotten most of it too. So I built
a small system for my work, and then another for this blog. They run on the
same rules:

- Every job gets its own folder.
- Every session ends with a log entry: what we decided, what turned out to be
  wrong, what comes next.
- Claims are marked as checked or assumed.
- A job can't be closed until whatever is worth keeping has moved into a
  knowledge base that later jobs can refer to.

The last rule matters most. It means a job isn't done just because it's
delivered.

It doesn't prove I learned anything. It's mostly the AI that reads those
notes, so I don't have to repeat myself, and the learning still has to come
from asking why and shipping. But general knowledge is what got cheap. What we
tried, and why, is something a new session won't know unless I kept it.

## What it costs

I write far less code than I used to, and I don't believe that's free. Reading
code and writing it are different skills, and I'm mostly practising one of
them.

Reviewing behaviour more than lines is a trade as well. It leans harder on my
own judgement, on tests, and on actually running the thing.

So is writing code one of the fundamentals? Not anymore, I think, not by hand.
The fundamentals are reading code and knowing what it does, designing how the
pieces fit, seeing a problem from more than one side, and judging which answer
is right for the job. I need all of them, whoever does the typing.

What I can't tell yet is whether they stay sharp when it's never me. That's
the part I'm still watching.

## Still the job

Ray's answer to inflating skills was a personal brand, and I agree with him.
Solving the real problem, adapting, and working well with AI don't show up in
a coding test. People have to see them over time, and this blog is part of how
I'm trying to show mine.

But a brand needs something under it, and for me that is still the old work.
The AI writes the code. I'm the one who answers for it. So I ask why, I ask
again from another side, I build the small version, I review what comes back,
I let other people pull the design apart, and I ship it.

Answers got cheap. Finding out which ones hold up is still the job.
