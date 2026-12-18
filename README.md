<p align="center">
  <img src="docs/assets/vouch-logo.jpeg" alt="Vouch — Verified Skill Wallet" width="220" />
</p>

<h3 align="center">Get hired on proof, not CVs.</h3>

<p align="center">
  The job platform where AI verifies what you can do, then matches you with employers who need it.
</p>

<p align="center">
  <img alt="Kwara AI Summit 2.0" src="https://img.shields.io/badge/Kwara_AI_Summit-2.0_Hackathon-0F7B5F?style=flat-square" />
  <img alt="Track" src="https://img.shields.io/badge/Track-Work-1D1D1F?style=flat-square" />
  <img alt="React" src="https://img.shields.io/badge/React-Vite_+_TypeScript-0B4F6C?style=flat-square" />
  <img alt="Supabase" src="https://img.shields.io/badge/Supabase-Postgres_+_Edge_Functions-0F7B5F?style=flat-square" />
  <img alt="OpenRouter" src="https://img.shields.io/badge/AI-OpenRouter-4B2E5A?style=flat-square" />
</p>

<p align="center">
  <a href="#">Live demo</a> · <a href="#demo-video">Demo video</a> · <a href="#how-i-built-it-with-an-ai-agent">How I built it with AI</a>
</p>

---

## The problem

Employers in Kwara and across Nigeria receive piles of AI-written CVs they cannot trust, so they fall back on referrals. Skilled people without connections get missed. A December 2026 Jobberman and Mastercard Foundation report found that **64% of Nigerian graduates are unemployed**, with skills gaps in 10 of 15 sectors.

## What Vouch does

| Step | What happens |
|------|--------------|
| 1. **Wallet** | One shareable link holding your projects, endorsements and Verified Skill Cards. |
| 2. **Skill gap** | A job shows what you have and what is missing: *"2 of 3 verified skills. Verify Excel now."* |
| 3. **AI Examiner** | A short practical task, then 2 timed questions about **your own answer**. |
| 4. **Integrity** | Tab switches, fullscreen exits and extended screens are **detected and flagged** on the card. |
| 5. **Apply with proof** | One tap on *I want this* sends your verified proof instead of a CV. |
| 6. **Employer view** | Employers see a short list of verified candidates, ranked by proof. |

> **Honest limits:** a browser cannot block phones or detect mirrored screens. Vouch detects and records suspicious signals, and relies on questions about the candidate's own work as the real check.

## Screenshots

_Add after building: Wallet · Lab · Employer view_

## Tech stack

- **Frontend:** React 18, Vite, TypeScript, Tailwind CSS, shadcn/ui, lucide-react, framer-motion
- **Backend:** Supabase (Postgres + Edge Functions)
- **AI Examiner:** OpenRouter (model: _fill in_), called only from Edge Functions
- **Hosting:** Vercel

## How to run it

```bash
git clone https://github.com/YOURNAME/vouch.git
cd vouch
npm install
cp .env.example .env   # add your Supabase URL and anon key
npm run dev
```

Edge Functions need `OPENROUTER_API_KEY` and `OPENROUTER_MODEL` set as Supabase secrets. **Never commit keys.** If no key is set, the app uses built-in fallback responses so the demo still works.

All data in this project is **fictional sample data**.

## Project structure

```
vouch/
├── src/
│   ├── app/          # pages: Home, Wallet, Verify, Lab, Jobs, Employer
│   ├── components/   # SkillCard, IntegrityBadge, CountdownRing, ui/
│   ├── hooks/        # useProctorGuard
│   └── lib/          # types, seed data, api, fallback
├── supabase/
│   ├── migrations/   # database schema
│   └── functions/    # generate-lab, inspect-interrogate, final-verdict
├── docs/             # plan, design system, agent log, pitch, assets
├── AGENTS.md         # rules every AI coding agent follows
└── README.md
```

## How I built it with an AI agent

- **Coding agent:** _fill in (e.g. Cline + qwen/qwen3-coder, or GitHub Copilot)_
- **Method:** plan first in read-only mode, one small task per prompt, review every diff, test, commit.
- **Guardrails:** [`AGENTS.md`](AGENTS.md) and [`docs/DESIGN.md`](docs/DESIGN.md) lock the stack, design and rules so the agent cannot invent features or styles.
- **Full log:** [`docs/AGENT_LOG.md`](docs/AGENT_LOG.md) records what I asked, what the agent got wrong, how I tested it and what I fixed myself.

**Key decisions I made myself:** _fill in from the log (e.g. detect-and-flag instead of block; API key only in Edge Functions; offline fallback for the live demo)._

## Open-source and tools used

React, Vite, Tailwind CSS, shadcn/ui, lucide-react, framer-motion, React Router, Supabase, OpenRouter. _Add anything else you use._

## Demo video

_Link here_

## After the summit

Pilot with Kwara employers and hub trainees, then: a Vouch Agent that finds jobs and applies with verified proof, school and ID record checks, and a trust layer other job platforms can plug into.

---

<p align="center">Built by <b>Abiodun Olabisi</b> at the Kwara AI Summit 2.0 Hackathon · Ilorin Innovation Hub · December 2026</p>
