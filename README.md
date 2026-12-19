<p align="center">
  <img src="docs/assets/vouch-logo-transparent.png" alt="Vouch logo" width="200" />
</p>

<h1 align="center">Vouch</h1>
<h3 align="center">Stop sending CVs. Send your Vouch.</h3>

<p align="center">
An AI career agent and a verified record of what a person can do, owned by that person, for any trade.<br/>
Built in two days for the <b>Kwara AI Summit 2.0 AI Hackathon</b> (Work track), Ilorin Innovation Hub, 18–19 December 2026.
</p>

<p align="center">
  <a href="https://vouch-two-phi.vercel.app"><b>Live demo</b></a> ·
  <a href="docs/AGENT_LOG.md"><b>How I built it with AI agents</b></a> ·
  <a href="docs/Vouch_Pitch_Deck.pdf"><b>Pitch deck (PDF)</b></a>
</p>

---

## Quick facts for reviewers

| Item | Value |
|---|---|
| Track | Work (help people learn skills, find work or earn money) |
| Theme fit | Agentic AI: Building Skills, Creating Wealth |
| Demo link | https://vouch-two-phi.vercel.app (opens without signing in) |
| Builder | Abiodun Olabisi, solo, Ilorin |
| Data | **Fictional sample data only.** No real names, NIN, phone numbers or certificates. |
| Simulated in the demo | Google/Apple sign-in, NIN check, CAC/business check, web job sourcing, email notices, interview/hire actions. Each is labelled "Simulated in demo" in the app. |
| Real in the demo | Onboarding flow, sample CV → claims extraction, AI skill lab with follow-up questions about the candidate's own answer, integrity detection (tab switch, window blur, fullscreen exit, paste, extended screen), wallet, skill-gap job matching, Manual/Auto-pilot apply flow, selective share link, employer shortlist. |
| AI in the app | Supabase Edge Functions call Groq. Every AI call has a deterministic offline fallback, so the demo never breaks if the network or the key fails. |
| Secrets | None in this repository. Keys live only in Supabase secrets (see [Security](#security-and-privacy)). |

---

## 1. The problem

- A December 2026 Jobberman and Mastercard Foundation report found that **64% of Nigerian graduates are unemployed**, with skills gaps in 10 of 15 sectors.
- AI can now write a perfect CV in seconds. Lines like "works well under pressure" appear on every CV and are never tested.
- So employers in Kwara, from a barber shop to a startup, stop trusting CVs and **hire by referral**. Skilled people without connections get missed.

## 2. The solution

**Vouch replaces "send me your CV" with "send me your Vouch".**

A person builds their Vouch once. AI agents turn their CV into individual claims, then help them **prove** those claims. Proven items are marked **Verified**; unproven ones stay **Claimed**; uncertain ones go to **Needs review**. The person chooses exactly which items each employer can see, and the Vouch agent matches their verified skills to jobs.

> ChatGPT can write your CV. It can't prove you can do the work. Vouch can.

### What makes it different

| Product | What it does | How Vouch differs |
|---|---|---|
| Jobberman | Job marketplace, CVs, employer-run tests | Vouch results are **owned by the person** and reused for every job |
| Credly | Digital badges for courses | Vouch proves **doing the work**, not finishing a course |
| Winumu | Proof of tech skills | Vouch covers **any trade** (barber, teacher, IT support…) and connects proof to jobs |
| SelectPrism (Prismforce) | Enterprise AI interviews owned by the employer | Vouch is **portable** and built for small Nigerian employers |
| Guild | Work and payment records for informal workers | Guild proves you showed up and got paid; Vouch proves you can do the job **before** you're hired |

---

## 3. Try it (5-minute judge journey)

Open **https://vouch-two-phi.vercel.app** in Chrome or Edge on a laptop (the skill lab is laptop-only).

**As a person**
1. Click **Build my Vouch** → choose a simulated sign-in → enter any fictional name and a Kwara town.
2. Pass the **simulated NIN check** (sample number, nothing is sent anywhere).
3. Pick one of **5 sample CVs** (3 technical: Frontend developer, Data analyst, IT support; 2 non-technical: Barber, Primary school teacher). Your name is filled in automatically. You can also paste your own fictional CV text.
4. The **claims agent** splits the CV into education, work, skill and character claims, each marked **Claimed**.
5. On a skill claim, click **Prove it** → the **AI skill lab** opens (Business Operations (Excel) or JavaScript Bug Fix):
   - a 3-minute practical task,
   - then **2 timed questions about your own answer** (35 seconds each, paste disabled),
   - integrity signals are **detected and flagged** live in the status bar.
6. Pass → a new **Verified Skill Card** slides into your wallet with its evidence and integrity log. A failed attempt is never shown publicly.
7. Open **Find matching jobs** → see matched vs missing verified skills → choose **Manual** (preview an application built only from verified items, then send) or **Auto-pilot (simulated)**.
8. Use **Share my Vouch** to pick which items are visible and copy a read-only link.

**As an employer**
1. From the home page click **I'm hiring** → simulated sign-in → business name and type.
2. Verify with **CAC number (optional)** or **phone + location check** (both simulated). Many small businesses have no CAC, so it is optional.
3. Pick a sample job or post your own.
4. See a **ranked list of verified candidates** (12 fictional people across trades), sorted by match then integrity.
5. Open a candidate's shared Vouch → **Invite to interview** or **Hire** (simulated confirmation).

**Reset:** the footer has **Reset demo**, which clears all Vouch data in your browser so the next judge starts fresh.

---

## 4. How the AI agents inside Vouch work

| Agent (Edge Function) | Input | Output (strict JSON) | Fallback |
|---|---|---|---|
| `extract-claims` | CV text | List of claims with category and status `Claimed` | Rule-based parser in `src/lib/fallback.ts` |
| `generate-lab` | Skill name | Practical task, broken artifact, marking rubric | Fixed task templates |
| `inspect-interrogate` | Task + the candidate's answer | Initial score + 2 questions about **that specific answer** | Keyword-based questions |
| `final-verdict` | Answer, the 2 replies, integrity telemetry | `VERIFIED` / `NEEDS_REVIEW` / `FLAGGED`, confidence, summary | Deterministic scoring with integrity penalties |

Design rules:
- **AI suggests, evidence decides.** Each card keeps the task, the answer, the replies and the integrity log so an employer can check it.
- **Low confidence goes to Needs review, never to a pass.**
- **Every response is validated** against a schema; anything invalid uses the fallback.
- **Stage Demo Mode** (hidden, `Ctrl+Shift+D`) only ignores the *extended-screen* signal so a projector doesn't flag the presenter. **It never changes grading.**

### Honest limits
A browser **can** detect tab switches, window blur, fullscreen exits, paste attempts and (in Chrome/Edge) an extended second screen.
A browser **cannot** detect a mirrored screen or reliably detect a phone. Vouch therefore **detects and flags**; it does not claim to block cheating. The real check is the follow-up questions about the candidate's own work. No webcam video is recorded or stored.

---

## 5. Architecture

```
Browser (React SPA on Vercel)
  │  pages in src/app, state in localStorage for the demo
  │
  ├── src/lib/api.ts ──► Supabase Postgres (sample profiles, jobs, applications)
  │                     anon/publishable key only, row-level security on
  │
  └── src/lib/api.ts ──► Supabase Edge Functions (Deno)
                          extract-claims · generate-lab · inspect-interrogate · final-verdict
                          └──► Groq API (key in Supabase secrets only)
        if any call fails ──► src/lib/fallback.ts (deterministic, offline)
```

### Tech stack
- **Frontend:** React 18, Vite, TypeScript (strict), Tailwind CSS 3.4, shadcn/ui-style components on Radix UI, lucide-react icons, framer-motion, React Router 6
- **Backend:** Supabase (Postgres, row-level security, Edge Functions on Deno)
- **AI:** Groq, called only from Edge Functions
- **Hosting:** Vercel

---

## 6. Project structure

```
Vouch/
├── README.md                  ← this file
├── AGENTS.md                  ← rules every AI coding agent had to follow
├── .env.example               ← public config template (no secrets)
├── index.html                 ← fonts, favicon, title
├── public/                    ← favicon, Vouch mark, partner logos (grey)
├── src/
│   ├── App.tsx                ← all routes
│   ├── app/                   ← pages
│   │   ├── Home.tsx           ← landing page
│   │   ├── Start.tsx          ← role picker (person / employer)
│   │   ├── StartPerson.tsx    ← person onboarding, sample CVs, claims
│   │   ├── StartEmployer.tsx  ← employer onboarding, business check, job
│   │   ├── Wallet.tsx         ← the person's Vouch (/u/:slug)
│   │   ├── SharedVouch.tsx    ← read-only shared view (/v/:slug)
│   │   ├── Verify.tsx         ← choose a skill to prove
│   │   ├── Lab.tsx            ← AI skill lab with integrity detection
│   │   ├── Jobs.tsx           ← skill-gap matching, Manual / Auto-pilot apply
│   │   ├── Employer.tsx       ← ranked verified candidates, interview / hire
│   │   └── Privacy.tsx        ← demo vs production privacy
│   ├── components/            ← SkillCard, CardStack, CountdownRing, IntegrityStatusBar, landing sections…
│   ├── hooks/useProctorGuard.ts ← integrity telemetry + Stage Demo Mode
│   └── lib/
│       ├── api.ts             ← data + AI calls, each with fallback
│       ├── fallback.ts        ← deterministic offline AI responses
│       ├── seed.ts            ← fictional candidates, jobs, lab templates
│       ├── sampleCvs.ts       ← 5 fictional sample CVs
│       ├── onboarding.ts      ← current user + Reset demo (localStorage)
│       ├── share.ts           ← selective share links
│       ├── privacyContent.ts  ← privacy page text
│       ├── supabase.ts        ← client (publishable key only)
│       └── types.ts           ← shared types
├── supabase/
│   ├── migrations/            ← 001 schema · 002 demo policies · 003 sample data · 004 demo jobs
│   └── functions/             ← _shared/groq.ts + 4 Edge Functions
├── docs/                      ← plan, design system, agent log, pitch, deck, test notes
└── .kiro/ · .github/          ← agent steering files (Kiro spec, Copilot instructions)
```

### Routes
| Route | Page |
|---|---|
| `/` | Landing page |
| `/start`, `/start/person`, `/start/employer` | Onboarding |
| `/u/:slug` | Your Vouch (wallet) |
| `/v/:slug` | Shared, read-only Vouch |
| `/verify`, `/lab/:sessionId` | Skill lab |
| `/jobs` | Matching jobs and applying |
| `/employer/start`, `/employer/:jobId` | Employer setup and candidates |
| `/privacy` | Privacy (demo vs production) |

---

## 7. Run it locally

**Requirements:** Node.js 20+ and npm.

```bash
git clone https://github.com/Abbey256/Vouch.git
cd Vouch
npm install
cp .env.example .env        # optional: add your own Supabase URL and publishable key
npm run dev                 # http://localhost:5173
npm run build               # type-check + production build
```

Without a `.env`, the app still runs fully on sample data and the offline AI fallback.

### Optional: your own backend
1. Create a Supabase project and run the SQL files in `supabase/migrations/` in order (001 → 004).
2. Set the AI secrets (never in code):
   ```bash
   npx supabase secrets set GROQ_API_KEY=<your key> GROQ_MODEL=openai/gpt-oss-20b
   ```
3. Deploy the functions:
   ```bash
   npx supabase functions deploy extract-claims --no-verify-jwt
   npx supabase functions deploy generate-lab --no-verify-jwt
   npx supabase functions deploy inspect-interrogate --no-verify-jwt
   npx supabase functions deploy final-verdict --no-verify-jwt
   ```
4. Put `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` (and in Vercel's environment settings for deployment).

---

## 8. How I built it with AI agents

| Tool | What I used it for |
|---|---|
| **GitHub Copilot** (VS Code agent mode) | Scaffold, early pages, most of Saturday's steps |
| **Kiro** | Spec-driven tasks from `.kiro/specs/vouch-mvp/` |
| **Cline + Qwen3 Coder** (OpenRouter, organiser credits) | A full second-agent code review, then fixes |
| **Impeccable** design skill | Design audit and polish, told to follow `docs/DESIGN.md` |
| **Google Gemini** | The Vouch logo |
| **Groq** | The AI inside the app |
| **AWS Quick** | Planning, briefs, competitor research, pitch deck |

**Method:** plan first, one task per prompt, review every diff, test, commit. Every agent had to read `AGENTS.md`, `docs/PLAN.md` and `docs/DESIGN.md` first, which lock the stack, the design and the honesty rules.

**The full record is in [`docs/AGENT_LOG.md`](docs/AGENT_LOG.md):** 32 rows, each with what I asked, what the agent did or got wrong, how it was tested, and what I decided myself.

**Examples of what I caught and corrected:**
- An agent reported "16 of 17 tasks complete". I didn't trust it and had a second agent review the code: it found **9 bugs, 4 of which broke the demo loop**.
- An agent made Stage Demo Mode **force a pass**. I removed it; grading must stay honest.
- Supabase suggested a database connection snippet for the browser. **Refused**: it would expose full database access.
- An early `.env.example` put the AI key in a `VITE_` variable, which ships to the browser. **Moved** to server-side secrets.
- Skill names didn't match, so earned cards never closed the skill gap; one job required a skill nobody could verify. **Fixed both.**
- The log itself cited test files that were never committed. **Corrected the record** (row 32) instead of hiding it.

---

## 9. Security and privacy

- **No secrets in the repo.** `.env`, `.env.*`, `supabase/.temp/` and scratch files are git-ignored. Only `.env.example` (placeholders) is committed.
- The browser only uses the Supabase **publishable** key. Row-level security is on; the demo policy allows reads and inserts of sample rows only.
- AI keys are **Supabase Edge Function secrets** and are never sent to the browser.
- **Sample data only.** The demo stores what you type in your own browser (localStorage); **Reset demo** clears it.
- No webcam video or audio is recorded.
- Production plans (see `/privacy`): licensed NIN provider with explicit consent, per-item sharing controls, one-time codes for sensitive items, export and delete, and design aligned with the **Nigeria Data Protection Act 2023**. Under-18 use ("Vouch Junior") only with parental consent. This is a prototype; the privacy page is not a final legal policy.

---

## 10. Roadmap after the summit

| When | What |
|---|---|
| Now (MVP) | Everything in [Try it](#3-try-it-5-minute-judge-journey) |
| Q1 2027 | Real sign-in, pilot with Ilorin Innovation Hub trainees and Kwara SMEs |
| Q2 2027 | NIN via a licensed provider, certificate and CAC checks through official portals |
| Later | Employer-confirmed work-history network, more trades in the lab, WhatsApp and local languages, Vouch Junior, API for job platforms |

**Business model:** free for people; employers pay per verified shortlist or hire.

---

## 11. Open-source used

React, React DOM, React Router, Vite, TypeScript, Tailwind CSS, PostCSS, Autoprefixer, Radix UI (Dialog, Slot, Tabs), shadcn/ui patterns, class-variance-authority, clsx, tailwind-merge, lucide-react, framer-motion, Supabase JS, tsx. All are used under their own open-source licences (mostly MIT). Fonts: Inter and Sora via Google Fonts.

Partner logos in `public/partners/` are shown only to say where Vouch was built ("Built at"). They do not imply a partnership.

---

<p align="center">Built by <b>Abiodun Olabisi</b> at the Kwara AI Summit 2.0 AI Hackathon · Ilorin Innovation Hub · December 2026</p>
