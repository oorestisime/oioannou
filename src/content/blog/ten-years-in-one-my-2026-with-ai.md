---
title: "Ten Years in One: My 2026 With AI"
path: /ten-years-in-one-my-2026-with-ai/
date: 2026-12-21
tags: ["AI", "Agents", "Leadership", "Personal"]
description: "2026 felt like ten years compressed into one. Instead of predicting 2027, a personal look back at my year with AI: what it let me build, what it cost at home, and why I am going into 2027 hoping for fewer bursts."
seoDescription: "Instead of predicting 2027, a personal look back at my year with AI: the bursts, the flat spring, what it cost at home, and a baby on the way."
ogImage: /img/ten-years-in-one-my-2026-with-ai/hero.jpg
readNext: ["/ai-promised-less-work/", "/internal-company-agent-lessons/", "/software-factory-shipped-what-i-approved/"]
---

Everyone is writing their AI predictions for 2027. I don't trust mine much, so instead I'm looking back at what 2026 did to me. It felt like ten years compressed into one.

This one is more personal than what I usually write here. Most of my posts this year were about tools, setups and numbers. This one is about the person using them.

## How it started

2026 found me in my first burst of energy. Over the holidays I'd been trying things with AI whenever I had time, and by January I had a ton of ideas I wanted to explore.

I had just become VP of Technology at [Bold.org](https://bold.org/), and I was still exploring what the role should be and what I should be doing. December 2025 had been my quietest month on GitHub since I joined. I knew I had the time and the capacity to try new things.

I was still unconvinced about the quality of AI code. [I read everything](/blog/i-still-read-the-code/). My idea was to delegate the parts of my work that weren't critical for production, and still validate all of it myself.

The first thing I set out to do was improve what our engineers could do, but invisibly. No distractions, nothing that would make the team go slower. Our codebase was seven years old. Not spaghetti, but it needed the cleanup and improvements that pile up after so many years. So I started with logging and moved us to structured events. I knew it would be a big benefit and would let the team debug faster, and nobody had to stop what they were doing.

To break down tickets for my agents without flooding the team's backlog, I created a new Linear team. I called it AGI: Agents Getting It done.

## The click

On a Thursday I merged the structured events PR. On Friday I started exploring: what if an agent did that? The idea was so good, and I was so close to finishing it, that I worked late that Friday, which I rarely do. On Saturday I spun it up on a machine, deployed everything to see how it would work, and sent a small teaser and demo to the exec team.

That was the beginning of Sherlog, the [internal company agent](/blog/internal-company-agent-lessons/) everyone at Bold.org now works with. After that it boomed. I was doing daily releases: create a skill, connect it to one thing, then another. Seeing usage explode and everybody so happy, while nobody really understood what I was doing, gave me a lot of energy.

I wasn't working extra hours. But I was obsessed.

## The comedown

February was more of a thinking stretch. I watched how people used Sherlog and looked for more opportunities like it. I wrote RFCs. I was already thinking about a software factory: going from a bug to a resolution without a person in the middle. That's when I started Moriarty.

Moriarty didn't take off, and not because the agent couldn't fix bugs. The burden landed on engineers. Who reviews it, when, at what priority? We couldn't fit it into our workflows and still keep engineers responsible for the result. And an engineer could fix the bug quicker with AI themselves, and feel the ownership. I ran into the same thing again in December: the hard part is [who owns the review](/blog/software-factory-shipped-what-i-approved/), not whether the agent can write the code.

At the same time the team was becoming more AI-driven, which meant more code reviews, a lot of them for me. After such a long burst I needed to calm down, and the context switching I wrote about in [AI promised less work](/blog/ai-promised-less-work/) caught up with me.

Spring felt flat. I didn't want to do much, just the bare minimum. I did a lot of thinking, and maybe a bit of AI doom. I still picked up work we had been putting off for months or years and that I could now take on by myself: a strict TypeScript ratchet on CI, and a rebuilt internal CLI. Back then we weren't sure whether to go with MCP or a CLI for internal tooling. We went CLI, and it let Sherlog become more autonomous and actually make changes. By June I was mostly reviewing other people's work and building very little myself.

## What it did at home

During the bursts, all I could think about was AI and ideas, and I was often on my phone. My wife was not happy about it, and she was right.

A burst feels like energy from the inside. From the outside, it looks like someone who is physically there and mentally somewhere else. That's unfair on the people closest to you, and it's the part of this year I most want to fix.

## The second half

In June we had our company offsite, and I left it with a ton of energy and renewed optimism about what I could do and what my role could be. Not necessarily at Bold.org, but in general. I started to see the grand line, let's say.

As a team leader and engineer, I now had the tools to think up and push forward projects that aren't just engineering but also product. The clearest example is the eligibility quiz. We rebuilt how Bold.org works out which scholarships a student qualifies for, and we started asking students for the missing details at the moment they matter. Since it launched in September, students who took the quiz applied to almost three times as many scholarships as similar students who skipped it. That means students finding scholarships that actually fit them. It's a win for them and for Bold.org, and I don't think I would have pushed for it a year earlier.

Another was Morse, which I built to explore how our emails could serve our students better. It started as an experiment, led to a lot of engineering work, and we now see wins across all our communications.

August was the biggest burst of the year, and my busiest month on GitHub ever. It's also when I restarted this blog with [my AI engineering setup, 15 months later](/blog/ai-engineering-setup-15-months-later/), followed by posts on the [oRPC contracts migration](/blog/orpc-contract-migration-factory/), which was a fun one, and [Quarry](/blog/introducing-quarry/).

The part I'm proudest of came later, and it wasn't mine: people on the team started owning projects like this themselves. One teammate started a project where scholarship drafts build themselves. When a donor deal reaches the right stage, Sherlog drafts the whole scholarship. A draft used to take about three days. Now it takes about three minutes. I didn't write any code for it. I just helped keep it pointed in the right direction.

Then our mobile engineer decided we could improve our verification rate and engagement by giving users passkeys and taking friction out of logging in. It turned into a move from Passport to Better Auth that unlocked a ton of other things. A 3–4% move in verification rate sounds small, but it means tens of thousands more verified students a year. Nobody asked them to do it. That's what I want more of.

## Outside of work

Not everything this year was about work, although AI found its way into most of it.

**I got fitter.** In the middle of the year I decided to get properly fit and lose the extra fat. I needed something funny to aim at, so the official goal became: be fit enough to hold my baby for longer. We're expecting our first child in January. I've lost 15 kg since, and I want to lose another 4. With the baby coming, I'm not sure that will happen.

**I got a 3D printer.** It has been extremely fun testing new models on 3D, and it's the most fun I've had with AI all year. I use the same agent workflows to design original pieces: layered paper theaters, agamographs that show a different picture from each side, shadow lamps. There are around a hundred of them now, and I give some away as free files in the [Offcuts](https://offmodel.media/offcuts/) section of Off Model. I also wrote there about [the models making my agamographs](https://offmodel.media/articles/ai-designed-anime-agamograph-3d-prints/) and about [Opus and Astra building The Pit](https://offmodel.media/articles/opus-astra-the-pit-agamographs/). Lately, a lot of what I print is for the baby.

**I built side projects without them eating my life.** [carer](https://carer.com.cy), [clssrm](https://clssrm.app), [replacemrr](https://replacemrr.com), [Deal Me Fit](https://dealmefit.com) and [Off Model](https://offmodel.media/). A few years ago each would have taken months of evenings. This year they didn't. clssrm even has two clients, lol.

**I restarted this blog.** There's a lot of shilling and paid posts about AI all over the place. I wanted to contribute a tiny bit about real use of AI in engineering at small companies, including the parts that don't work.

**I started meeting people.** I've worked remotely for so many years that I didn't have many contacts in my field in Cyprus. This year I gave a talk at DevFest Cyprus and started going to meetups. It's good to finally be talking with engineering and tech leaders here.

## How December finds me

I'm in my last burst of the year, knowing I'll be off for more than a month when the baby arrives. I'm printing things for the newborn, running some wild experiments I can revisit in February, and making sure the team is set up for January. Hopefully by the time I'm back, they'll have more ideas for their own projects.

I also accept that AI is not AGI yet. Models cheat and don't follow instructions. My last two posts were about exactly that: [reviewers need a rulebook](/blog/automated-code-review/), and [the software factory shipped what I approved, not what we agreed](/blog/software-factory-shipped-what-i-approved/).

## What 2026 taught me

There's too much talk about AI on X. It's either boom or doom, and there's always someone talking about the best of this and the best of that.

The only way to keep up is to try. Nobody knows yet how best to work with AI. Experiment and find your own way, because the unlocks aren't the same for everyone.

## What 2027 could look like

If I had to say something will happen in 2027, it's more formal proof around AI work. Not "the agent says it followed the plan," but proof that it followed instructions and didn't ignore decisions.

And every company is doing multi-agent orchestration right now. I think soon it's going to be about how agents and humans work toward a common goal. Think of something like Todoist, but for collaboration between people and agents. You can already see it with [Plannotator's Inbox](https://plannotator.ai/docs/reference/inbox/) and [Vercel Board](https://vercel.com/blog/introducing-vercel-board).

As for me, I'm going into 2027 knowing I'll have fewer bursts, maybe not many, because I'll be tired until I get my bearings. What makes that okay is the biggest thing 2026 gave me: I can [work on the move](/blog/grok-bot-drives-my-opencode/), in bursts, without being locked in a room at my PC. After February I can concentrate on my newborn and still keep up with the work. At least, that's what someone who isn't a father yet hopes. We'll see. :D

I'm also going in hoping my team gets the bursts. If every engineer had one burst like my January in a year, the team would ship so much more value to our users.

The side projects: some on autopilot, some discontinued. No pressure there.

The real goal for 2027 is still the one I set in the middle of this year: be fit enough to hold my baby for as long as they want. I'm 15 kg down, and I still suspect the 3 a.m. laps around the living room will beat me. Deal Me Fit doesn't have a workout for that yet.

> **A note on how this article was written:** AI interviewed me about my year and drafted this post from my answers. The year, the feelings and the decisions are mine.
