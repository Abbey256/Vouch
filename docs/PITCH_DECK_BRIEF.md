# PITCH_DECK_BRIEF.md — for the Figma agent
Rules (official): max 5 slides, exported as PDF. Judged: Impact 25% · Building with AI agents 25% ·
Innovation 20% · Feasibility 15% · Presentation 15%. Sample data only. No invented numbers.

## Style
16:9. Match docs/DESIGN.md: background #F5F5F7, dark card #0B1117, accent green #0F7B5F, logo teal/green.
Headings Sora 600/700, body Inter. Logo: docs/assets/vouch-logo-transparent.png. lucide-style line icons.
One idea per slide, max ~30 words of body text per slide. Big numbers, real screenshots, no stock photos,
no purple/blue AI gradients, no emojis. Footer on every slide: "Vouch · Kwara AI Summit 2.0 · Work track".

## Slide 1 — The problem (Impact)
Title: "Send me your CV" is broken.
Big stat: 64% of Nigerian graduates are unemployed. (Source: Jobberman & Mastercard Foundation, Dec 2026)
3 short lines: AI-written CVs anyone can fake · Experience that can't be checked · So employers hire by referral.
Bottom line: "From a barber in Ilorin to a startup in Lagos, employers can't tell who is real."

## Slide 2 — The solution (Innovation)
Title: "Send me your Vouch."
Subline: A lifelong, verified record of what you can do and what you've done, built and checked by AI agents.
Visual: [SCREENSHOT: wallet with dark hero card + stacked skill cards].
3 chips: Verified · Claimed · Needs review — "always shown honestly".
Small line: "Jobberman helps you write a better CV. Vouch makes the CV unnecessary."

## Slide 3 — How it works (Feasibility + demo)
4-step row: Build (agent sets up profile) → Prove (AI lab questions your OWN answer) → Share (one link) →
Get hired (skill gap + apply with proof; employer sees verified shortlist).
Visual: [SCREENSHOT: lab question with countdown] + [SCREENSHOT: employer "3 verified candidates"].
Tag clearly: "Live in demo" vs "Simulated (NIN, sign-in, CAC)".

## Slide 4 — How I built it with AI agents (25%!)
Title: "I directed the agents. The evidence decides."
Agents/tools: Cline + Qwen3 Coder (OpenRouter), Kiro, GitHub Copilot, Impeccable, Gemini (logo),
Claude Haiku via OpenRouter (in-app AI Examiner).
3 real examples from docs/AGENT_LOG.md (fill from the log, in my words), e.g.:
- "Agent said 'all 16 tasks done'. I had a second agent review: it found 9 bugs, 4 broke the demo loop."
- "Agent made Stage Demo Mode force a pass. I removed it: grading must stay honest."
- "Agent put the AI key where the browser could read it. I moved it to server-side secrets."
Visual: [SCREENSHOT: AGENT_LOG table] + [SCREENSHOT: git commit history].

## Slide 5 — After the summit (Feasibility + vision)
Goal: replace "send me your CV" with "send me your Vouch" — Kwara first, then Nigeria, then Africa.
Roadmap: Q1 2027 pilot with Kwara SMEs + Ilorin Innovation Hub trainees, real sign-in ·
Q2 2027 NIN via licensed provider, certificate + CAC checks · Later: employer-confirmed work-history network,
Vouch Junior (with parental consent), API for job platforms.
Model: free for people; employers pay per verified shortlist.
Close: demo link + GitHub link + "Built by Abiodun Olabisi".

## Screenshots needed (take on Saturday morning, after bugs are fixed)
wallet hero · lab question · verdict/new card glow · jobs skill gap · employer shortlist · AGENT_LOG · git log.
