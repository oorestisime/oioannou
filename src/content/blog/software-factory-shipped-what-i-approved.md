---
title: "The Software Factory Shipped What I Approved. Not What We Agreed."
path: /software-factory-shipped-what-i-approved/
date: 2026-12-17
tags: ["AI", "Agents", "OpenCode", "Engineering"]
description: "In one long agent session, the code matched the tickets and the tickets matched the summary I approved. It still wasn't what we had agreed."
ogImage: /img/software-factory-shipped-what-i-approved/hero.jpg
---

The code matched the tickets. The tickets matched the summary I approved. Two AI reviewers found real bugs, the tests passed, and we merged it. It still wasn't what we had agreed to build.

It happened in one long [OpenCode](https://opencode.ai/) session over a weekend in December, the kind of long-running agent work people now call a software factory. [Astra 6.3](https://developers.openai.com/api/docs/models/gpt-6.3-astra) had come out that Friday, and I was trying it out. Afterwards I went back through the session to understand how we got there. An agent losing a detail in a long session is not new, and I have [written about it before](/blog/i-still-read-the-code/). What caught my attention this time is that every check we had was faithful to the step right before it, and none of them looked any further back.

That seems like a real risk with this way of working. The longer the task, the more steps sit between a decision and the code that should follow it.

![Five photocopies of the same note in a row, each more worn than the last and each stamped APPROVED in green. They read "replaceable persistent working memory per case", then "replaceable working memory per case", then "replaceable working memory", then "sessions are disposable". On the last copy the text has blurred into an unreadable ghost of the first note, still stamped.](/img/software-factory-shipped-what-i-approved/hero.jpg)

## What happened

I was continuing a proof of concept at [Bold.org](https://bold.org/): two agents that help our support team with incoming cases, both running [OpenCode](https://opencode.ai/docs/sdk/) inside [Cloudflare Sandbox](https://developers.cloudflare.com/sandbox/). It is experimental and not in production. I steered it for a whole weekend in one session, mostly from my phone while doing other things.

On Saturday morning we agreed that the orchestrator, the agent that follows a case, keeps one ongoing OpenCode session per case. The investigator starts fresh every time. If a session is lost, we rebuild it from the database. Persistent, but replaceable. The agent wrote it into four design docs.

On Sunday evening, a day and a half and many other tasks later, the agent summarized the next milestone. It asked for real model calls, case history and recovery. It didn't mention the ongoing session, and it didn't say we were dropping it. I approved it. What got built didn't continue the same session when a new message arrived. It called the model directly and sent the whole case history again every time.

I only noticed three hours after it merged, while asking about a second model provider: "Thats enabled through opencode anyway no?" The agent checked the docs, said the code didn't match the design, and we fixed it that evening.

## Each check looked one step back

None of the checks was careless. The reviewers found real bugs and the tests did their job. But look at what each one had in front of it:

- The reviewers had the code and the tickets.
- The tests had the code.
- I had the summary.
- Nobody had the decision.

It sat in the repo the whole time. Writing it down was not the problem. Nothing checked against it.

My own check was no different. I didn't approve Sunday's summary by accident. I read it and agreed with it. It just didn't mention the session decision, and when something isn't mentioned, I read it as unchanged. I suspect most of us would read it the same way.

By then the decision had already faded. It had two parts: the session is persistent, and it is replaceable. Over the weekend the session was compacted 14 times, across roughly 430 million tokens, most of them cached context being read again. Here is how the summaries described it:

- **Saturday morning:** "replaceable persistent working memory per case"
- **Saturday afternoon:** "replaceable working memory per case"
- **Saturday evening:** "replaceable working memory"
- **From Saturday night:** sessions "are disposable"
- **Sunday, before the tickets:** not mentioned at all

We did want to be able to throw a session away and recover it, just not on every message. "Disposable" kept the first part and lost the second, and so did the tests: we had one for recovering a session and none for continuing one. I don't know whether the summaries caused the code to drift, but by Sunday evening nothing in the chain still held the half we lost.

## Where that leaves me

I am still iterating on how I work with AI, and [I want agents to talk to me less](/blog/grok-bot-drives-my-opencode/). If I had read the diff line by line, I would have seen it wasn't using OpenCode. But reading every line is what I am trying to stop doing, and short summaries are where this decision got lost.

The checks I have are good at telling me whether something works. [Our reviewer's rulebook](/blog/automated-code-review/) is good at telling me whether it fits the codebase. Neither tells me whether it is what we agreed, especially when breaking the decision makes nothing fail. And if the agent tracks decisions for me, the agent that dropped this one is the one ticking it off.

I don't have an answer yet. What bothers me most is that if you showed me Sunday's summary again, without telling me what happened afterwards, I would probably approve it again.

> **A note on how this article was written:** AI helped me go back through the session, its summaries and my notes, and draft this article. The experience, decisions and opinions are mine.
