---
title: 'How I Use Claude Opus 5.5 to Run a Small App Business'
seoTitle: 'How I Use Claude Opus 5.5 in Claude Code: A Real Workflow'
description: 'How I use Claude Opus 5.5 in Claude Code to run a small portfolio of apps and websites: the weekly search loop, shipping pages end to end, finding out why my blog dropped, and what I still check myself.'
pubDate: 'Dec 06 2026'
publishAt: '2026-12-06T12:53:11-06:00'
tags: ['ai', 'building']
heroImage: '../../assets/ai-tools-hero.jpg'
takeaways:
  - "I use Opus 5.5 inside Claude Code as an operator across all my repos: it pulls the numbers, makes the change, checks it in a browser, deploys it and writes down what it did."
  - "The biggest win has been a weekly Search Console loop. Heirloom went from 2 to 16 Google search clicks across two weekly snapshots. It is an early signal, not proof that the title changes drove it."
  - "It is best when the job has many steps: build files, write a page, test the flow, push, request indexing, log a date to judge it."
  - "I still own the calls: what to build, what goes public, and anything with a password or money. It is also good at telling me when the data is lying, like bot traffic that looked like visitors."
faqs:
  - q: "What is Claude Opus 5.5 good at?"
    a: "Anthropic released Opus 5.5 on September 22, 2026 and says it leads in agentic coding, computer use and knowledge work, and that it is especially good at long, sprawling jobs. In my own use the strength is multi-step work: pulling data, changing code and content, testing the result in a browser, deploying it and recording what happened."
  - q: "How much does Claude Opus 5.5 cost?"
    a: "On the API, Anthropic lists Opus 5.5 at $4 per million input tokens and $20 per million output tokens, which it says is 20% less than Opus 5. Cache reads are $0.20 per million tokens. I use it through Claude Code rather than calling the API directly."
  - q: "Can Claude Opus 5.5 work with Google Search Console?"
    a: "Yes, through scripts. I have small Python scripts that call the Search Console API for clicks, impressions, positions and URL inspection, and Opus runs them and reads the results. Requesting indexing has no general API, so Opus does those requests in Search Console through the Chrome extension, about ten a day across my sites."
  - q: "Do you still use GPT-6 Astra?"
    a: "Yes. I use Astra in Codex on some of my repos, and some projects are split so Codex owns one part and Claude Code another. I wrote about the Astra side of my workflow in a separate post."
  - q: "Does an AI agent replace a marketer or developer?"
    a: "Not for me. It does a lot of the work, but I decide what to build, which ideas are worth testing, and what gets published. It also asks before anything outward-facing, like sending a message or posting, and it never types my passwords."
---

**Quick answer:** I run Claude Opus 5.5 in Claude Code as the day-to-day operator for my apps and websites. It pulls Search Console, Bing and analytics numbers, picks the pages worth changing, makes the change, tests it in a browser, deploys it and logs a date to judge the result. The part that makes it useful is not the code. It is that one session carries a job all the way from "what should we do?" to "it's live and here's the proof."

I build a lot of small things: iPhone apps, a payment-link product called [Mandalo](https://getmandalo.net), a letter-reading app called [Heirloom](https://readheirloom.com), a race-tracking app called [HypeLap](https://hypelap.com), and this blog. The hard part of a portfolio like that has never been one big feature. It is the hundreds of small jobs across a dozen repos that each need doing properly. That is where Opus 5.5 has earned its place.

## My setup

Nothing exotic:

- **Claude Code in the Claude desktop app**, opened on my `~/Developer` folder so it can see every repo.
- **Opus 5.5** as the model. Anthropic [released it on September 22, 2026](https://www.anthropic.com/claude-opus-5-5) and describes it as strongest at agentic coding, computer use and long, sprawling jobs. That matches how I use it.
- **A handful of scripts** it can run: one pulls Google Search Console and Bing Webmaster data for all my sites, one checks which pages are indexed, one pulls App Store Connect numbers.
- **The Chrome extension** for the few things that only exist in a web UI, like Search Console's "Request indexing" button.
- **Memory files and a running log.** Claude Code keeps short notes between sessions (repo paths, rules like "never commit these files", what we're waiting to judge). I also keep a plain markdown SEO log where every change gets a baseline and a judge date.

## Example 1: the weekly search loop

This is the workflow that has paid off most.

Once a week (and whenever I say "check latest"), Opus pulls the last seven days from Search Console for each site, compares it to the week before, and looks for pages that are close to page one but getting few clicks. Then it reads the actual queries for those pages and changes the title, the opening answer or a section to match what people are searching.

Two rules make it work:

1. **Every change gets a baseline and a judge date in the log.** No "I think it helped." For example: Heirloom's Kurrent alphabet guide was retitled on November 27 to match "kurrentschrift alphabet" searches. The week before it had 1 click from 172 impressions at position 6.9. The week after: 6 clicks from 293 impressions at position 4.4.
2. **Don't touch a page again until its judge date.** Search results move slowly. Changing a page every two days makes it impossible to tell what worked.

Heirloom went from **2 Google clicks** in the week of November 21 to **16** in the week of November 28. Those are small numbers, and clicks don’t necessarily mean unique visitors. The increase followed changes to titles and opening answers, but two weeks of data on their own don’t show what caused it.

The same loop also tells me when to leave things alone. A lot of my weekly notes end with "checked, left alone," which is just as valuable.

## Example 2: shipping a page end to end

The best way to see what a model like this can do is to give it a job with a lot of steps. Here is one from this week, for Mandalo:

- Build real downloadable invoice templates (PDF, Word and Excel with working totals) for snow removal, using a generator script so the files stay consistent.
- Write a new lawn care contract page, with the agreement text, a Word and PDF version, price clauses and FAQs.
- Change the fill-in invoice tool so that a visitor can click "Send it as a payment link" and land in a new account with their invoice already filled in.
- Run the site locally, click through the flow in a browser, and check whether the draft survives signup.
- Run the tests, push, wait for the deploy, and check that every new URL returns 200 on the live site.
- Request Google indexing for the new pages, submit them to Bing, and write the baselines in the log.

That was one session. I described what I wanted in a couple of sentences and reviewed the result. The parts I would usually skip when tired, like the browser test and the live check, are the parts it never skips.

Not every quick win is a slow one, either. In November it built a Houston turkey trot page for HypeLap with start times for each race. Within two days it was getting impressions at an average position of 7 and was number one for "turkey trot times 2026." Fresh, specific pages for something people are searching *this week* can rank very fast.

## Example 3: finding out what actually happened

Some of the most useful work is diagnosis.

Around November 9, Google impressions for this blog fell from about ten a day to almost zero. My first thought was that something was broken. Opus checked the obvious things (robots.txt, canonicals, status codes, redirects, manual actions) and they were all fine. Then it ran Google's URL Inspection API against every page in my sitemap: **111 of 123 pages are still indexed**. In that snapshot, the other 12 were newer posts that Google had discovered but not yet crawled.

So I wasn't looking at a sitewide removal from the index. Search visibility had dropped, and some newer pages were still waiting to be crawled. That is a different problem with a different fix: fewer, more focused posts on the topics that actually earn searches. Here those are building with AI and [iPhone Duo development](/blog/iphone-duo-screen-sizes-and-layout-notes-for-developers/). That is part of why this post exists.

It is also good at catching data that looks better than it is:

- A page on Mandalo seemed to be getting visits from Google. Opus looked closer: they came from Linux machines in a pattern that matches rank-checking bots, not people.
- A burst of invoice downloads came from Hong Kong, Singapore and Beijing within the same minute. Also bots.
- When a number is missing from App Store Connect, it reports it as "not reported," not as zero.

Without that, I would be making decisions on numbers that aren't real.

## What I still do myself

Opus 5.5 does a lot, but some things stay with me:

- **What to build and what to test.** It gives a recommendation with the data behind it. I make the call.
- **Anything public.** It asks before posting, sending a message or publishing on my behalf, and I review posts like this one before they go live.
- **Passwords and money.** It doesn't type my passwords or approve its own permission prompts. If a site needs me to sign in, it stops and asks.
- **Checking that "done" means done.** It's good about this, but scheduled things fail in boring ways. Two of my scheduled blog posts missed their publish time because a GitHub cron job ran hours late. Now the rule is to check the live page after the publish time, not trust the schedule.

## What makes it work

A few habits made the difference more than any single prompt:

1. **Give it the real state, not a summary.** Let it look at the repo, the analytics and the live site before deciding anything.
2. **Write rules down once.** "Use worktrees in this repo because another session is working in it." "Use Cloudflare for site analytics, not GA4." "Commit messages end with this line." Memory files mean I don't repeat myself every session.
3. **Ask for proof.** A commit is not a deploy, and a deploy is not a working page. The best sessions end with "here's the live URL returning 200" or "here's a screenshot of the flow."
4. **Keep a log.** The SEO log is the single most useful file I have. It turns a pile of small changes into something I can learn from.

## Opus 5.5 and Astra

I don't use only one model. I [use GPT-6 Astra in Codex](/blog/how-weve-been-using-astra/) on some repos, and a few projects are split so Codex owns one part and Claude Code another. The habits are the same either way: inspect first, make the smallest change that does the job, verify it and write down what happened.

What Opus 5.5 has added for me is stamina on long, many-step jobs and good judgment about when to stop and ask. For a one-person app business, that's the difference between an assistant that writes code and one that actually helps run the business.

Next up: how I use Grok bot alongside all of this.
