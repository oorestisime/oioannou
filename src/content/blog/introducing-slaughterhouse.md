---
title: "Cause of Death: A ClickHouse Client That Does Autopsies"
path: /introducing-slaughterhouse/
date: 2026-12-27
tags: ["Engineering", "ClickHouse", "Blood", "Agents", "Open Source"]
ogImage: /img/introducing-slaughterhouse/hero.jpg
description: "A new language called Blood came out and I asked if it had a ClickHouse client. Now it does, plus a terminal client that tells you what is killing your server. For humans, and for the agents they let near production."
seoTitle: "Slaughterhouse: A ClickHouse Client in Blood"
seoDescription: "slaughter is a small, fast ClickHouse client for the terminal: live top, CPU and memory by query, and autopsies of slow ones. Built for humans and agents."
readNext: ["/introducing-quarry/", "/how-a-hi-can-be-expensive/", "/grok-bot-drives-my-opencode/"]
---

Two days before Christmas I saw that a new programming language had come out, called [Blood](https://blood-lang.org). My first question was whether it had a ClickHouse adapter.

It didn't. By Christmas Eve it did, and things had gotten a bit out of hand. :D

![The word SLAUGHTERHOUSE in glossy red letters, hanging from meat hooks and dripping.](/img/introducing-slaughterhouse/hero.jpg)

[Slaughterhouse](https://github.com/oorestisime/slaughterhouse) is two things. It's a ClickHouse library for Blood, and it's `slaughter`, a ClickHouse client for your terminal that runs on that library. If you never write a line of Blood, the second one is for you.

```sh
curl -fsSL https://raw.githubusercontent.com/oorestisime/slaughterhouse/main/install.sh | sh
```

It's one file of 4 to 5 MB, for Linux and Apple silicon Macs, and it starts in under a millisecond.

## What is my server doing?

I started with the obvious part: run a query, get a table. Then I pointed it at a busy server and wanted to see what was going on in there.

My first `slaughter top` listed what was running right now. But on a busy ClickHouse most queries are gone before you can read them. So now it also groups everything that finished in the last minute by kind of query, with runs per second, errors, memory and how much of the load each one is.

![slaughter top in a terminal: 285 queries per second, and a table of query kinds with runs per second, errors, median and 95th percentile times, memory, share of the load, user and query text.](/img/introducing-slaughterhouse/recent.jpg)

`slaughter drain` asks the same question about a day or a week: what is eating the CPU, the memory and the disks? On a real server, it pointed at a small query that takes 23 ms. Nobody would look at that twice. It ran 2.1 million times that day and was 31% of the CPU.

## The query was innocent

`slaughter autopsy` is the one I was sceptical about. You give it the ID of a query that was slow or died, and it should tell you why. I didn't see how a CLI could know that.

It can't, so it doesn't try. It collects everything ClickHouse remembers about that one run, puts it next to how the same query usually behaves, and leaves the verdict to you.

![slaughter autopsy in a terminal: one run took 365 ms where 22 ms is usual, read the same number of rows as always, and waited 519 ms for a CPU instead of 16 ms.](/img/introducing-slaughterhouse/autopsy.jpg)

One of our queries took 1.9 seconds instead of its usual 5 ms. Look at the SQL and you'd start optimizing it. But there was nothing wrong with it: its server had been up for 39 seconds.

## Safe to hand to an agent

Agents write a lot of the SQL these days, so `slaughter` is made for them too:

- A saved connection can be read-only, with limits on memory, time and rows that ClickHouse itself enforces. The password stays out of the chat.
- Results are kept short, and say what was left out. I've [written before](/blog/how-a-hi-can-be-expensive/) about what happens to your tokens otherwise.
- `slaughter schema` gives it the columns, sizes and sort keys in one go, so it doesn't guess.
- `slaughter top --filter agents` shows you what they're up to.

And `autopsy` turned out to be exactly what an agent needs. Give it only the text of a slow query and it can easily blame that. Give it the evidence and it has something to work with.

So I handed it to one, with read-only access to a real server. It came back with five things to fix in our queries, and a list of complaints about `slaughter`. The main ones are fixed in v0.8.1.

## If you do write Blood

Then you get the library, which speaks ClickHouse's own protocol. No HTTP, no C.

```rust
@derive(slaughter.Row)
struct Visit { id: u64, page: str, seconds: Option<f64>, tags: Vec<str> }

let c = slaughter.Conn.open(slaughter.Config { host: "localhost" })?
defer c.close()

c.insert_rows<Visit>("visits", visits)?
let latest = c.rows<Visit>("SELECT * FROM visits LIMIT 10")?
```

I wanted to know how it compares, so I ran it against the C++, Go and Rust clients. It's first or level in 11 of 12 tests, and the C++ client takes the last one by 6%. Against ClickHouse Cloud it used the least CPU of all of them, in every test. The [numbers and how I measured them](https://github.com/oorestisime/slaughterhouse/blob/main/docs/library.md#benchmarks) are in the repo.

If you write TypeScript, that's what [Quarry](/blog/introducing-quarry/) is for. Quarry builds the queries in your app, `slaughter` tells you what they did to the server.

## Bring me a body

Install it, run `slaughter top --trouble` against your own ClickHouse, and see if it finds something. Then take your worst query and run an autopsy on it.

If it gets something wrong, or there's something you always want to know about your server and never can, [open an issue](https://github.com/oorestisime/slaughterhouse/issues).
