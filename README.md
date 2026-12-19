<p align="center">
  <img src="docs/assets/vouch-logo.jpeg" alt="Vouch — Verified Skill Wallet" width="220" />
</p>

<h3 align="center">Get hired on proof, not CVs.</h3>

<p align="center">
  <strong>Demo:</strong> <a href="https://vouch.vercel.app">https://vouch.vercel.app</a> (Add your Vercel URL here)
</p>

<p align="center">
  <img alt="Kwara AI Summit 2.0" src="https://img.shields.io/badge/Kwara_AI_Summit-2.0_Hackathon-0F7B5F?style=flat-square" />
  <img alt="Track" src="https://img.shields.io/badge/Track-Work-1D1D1F?style=flat-square" />
  <img alt="Built with AI" src="https://img.shields.io/badge/Built_With-AI_Agents-4B2E5A?style=flat-square" />
</p>

---

## What It Does

Nigerian employers are flooded with AI-written CVs they cannot trust, so they fall back on referrals. Skilled people without connections get missed. A December 2026 Jobberman and Mastercard Foundation report found that **64% of Nigerian graduates are unemployed**, even though many have practical skills.

**Vouch replaces the CV with proof.** It's a candidate-owned wallet of Verified Skill Cards. Each card is earned by completing a practical task followed by AI questions about the candidate's own answer. The verification process detects and flags suspicious behavior—tab switches, fullscreen exits, extended screens, paste attempts—so the proof is trustworthy.

Jobseekers get one shareable wallet link. Employers see only verified candidates ranked by proof. Both sides skip the CV noise and find the right match faster.

---

## The Demo Loop

Try the full experience at **[your-demo-url]** (works on mobile and desktop):

1. **Open the sample wallet** at `/u/tunde-ade` — see projects, endorsements, and 1 verified JavaScript skill
2. **Browse jobs** at `/jobs` — the "Operations Assistant" job shows: *"You have 1 of 2 verified skills. Verify Business Operations (Excel) now →"*
3. **Start verification** at `/verify` — choose "Business Operations (Excel)" (3-min task + 70s questions)
4. **Pre-flight checks** — fullscreen required, single screen detected, browser compatibility check
5. **Complete the task** — fix a broken Excel formula in 3 minutes (countdown + telemetry tracking)
6. **Answer 2 AI questions** — 35 seconds each, about YOUR specific answer (paste disabled)
7. **Verdict** — new Verified Skill Card animates into the wallet with integrity log
8. **Apply with proof** — one tap on *"I want this"* sends verified proof + wallet snapshot
9. **Employer view** at `/employer/:jobId` — see 3 verified candidates ranked by proof, with integrity reports

**Live wow moment:** Try switching tabs during the lab—a red flag appears and is recorded on the card.

---

## Tech Stack

- **Frontend:** React 18, Vite, TypeScript (strict), Tailwind CSS, shadcn/ui, lucide-react, framer-motion
- **Routing:** React Router v6
- **Backend:** Supabase (Postgres database + Edge Functions in Deno)
- **AI Examiner:** OpenRouter API (model: `anthropic/claude-haiku-5.5`) — LLM calls ONLY in Edge Functions
- **Deployment:** Vercel (frontend), Supabase (database + Edge Functions)
- **Design system:** Apple Wallet-inspired cards, Apple Human Interface principles, restrained glass materials

---

## How to Run Locally

### Prerequisites
- Node.js 18+ and npm
- (Optional) Supabase project + OpenRouter API key for live AI Examiner

### Steps

```bash
# Clone the repository
git clone https://github.com/YOUR-USERNAME/vouch.git
cd vouch

# Install dependencies
npm install

# (Optional) Set up environment variables
# Copy .env.example to .env and add your keys:
# - VITE_SUPABASE_URL=your_supabase_url
# - VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
# (Edge Functions need OPENROUTER_API_KEY and OPENROUTER_MODEL set as Supabase secrets)

# Run the development server
npm run dev

# Build for production
npm run build
```

**Note:** The app works offline with deterministic fallback data if no Supabase/OpenRouter keys are provided. This ensures the demo never breaks during presentations.

All data in this project is **fictional sample data only**—no real names, phone numbers, emails, NINs, or certificates.

---

## AI Agents & Tools Used

This project was built at the **Kwara AI Summit 2.0 Hackathon (Work track, Dec 18–19, 2026)** using AI-first development:

### AI Coding Agents
- **Kiro** — primary agent for task orchestration, code generation, testing, and debugging
- **GitHub Copilot** (VS Code) — code completion and in-editor suggestions
- **Impeccable** (VS Code extension) — accessibility and design system compliance checks

### AI Services
- **OpenRouter** — LLM API provider for the AI Examiner (3 Edge Functions: generate-lab, inspect-interrogate, final-verdict)
- **Model used:** `anthropic/claude-haiku-5.5` (default for all 3 examiner steps)

### Development Method
1. **Locked specifications:** [`AGENTS.md`](AGENTS.md), [`docs/DESIGN.md`](docs/DESIGN.md), and [`docs/PLAN.md`](docs/PLAN.md) define all requirements, design tokens, and architecture before any code
2. **One task per prompt:** Each task from [`.kiro/specs/vouch-mvp/tasks.md`](.kiro/specs/vouch-mvp/tasks.md) was executed individually
3. **Human review loop:** Every agent output was reviewed, tested with `npm run build`, and committed only after verification
4. **Full audit trail:** [`docs/AGENT_LOG.md`](docs/AGENT_LOG.md) records 21 tasks—what was asked, what the agent did, what went wrong, and what I fixed myself

### Key Human Decisions
- **Honest integrity claims:** Use "detects and flags" instead of "blocks cheating"—browsers cannot reliably block phones or mirrored screens; the real check is the AI questions about the candidate's own work
- **API keys only in Edge Functions:** Never expose OpenRouter API key in frontend code
- **Deterministic fallback:** Every LLM call has a local fallback ([`src/lib/fallback.ts`](src/lib/fallback.ts)) so the demo survives Wi-Fi drops
- **Impeccable integration:** Added accessibility validation after the first landing page felt generic; wanted design guidance to follow the locked Apple Wallet aesthetic
- **Stage Demo Mode:** ignores only the extended-screen signal; answer quality and other telemetry still determine the verdict

---

## Open-Source Libraries Used

- **React** (MIT) — UI library
- **Vite** (MIT) — build tool and dev server
- **TypeScript** (Apache 2.0) — type-safe JavaScript
- **Tailwind CSS** (MIT) — utility-first CSS framework
- **shadcn/ui** (MIT) — React component library (Badge, Button, Card, Dialog, Tabs)
- **Radix UI** (MIT) — accessible component primitives (via shadcn/ui)
- **lucide-react** (ISC) — icon library (stroke 1.5, no emojis)
- **framer-motion** (MIT) — animation library (spring physics, layout animations)
- **React Router** (MIT) — client-side routing
- **Supabase JS Client** (MIT) — database and Edge Functions client
- **class-variance-authority** (Apache 2.0) — variant-based component styling

All dependencies listed in [`package.json`](package.json).

---

## Deployment

### Frontend (Vercel)
1. Connect your GitHub repo to Vercel
2. Set environment variables in Vercel dashboard:
   - `VITE_SUPABASE_URL` (optional, falls back to seed data)
   - `VITE_SUPABASE_ANON_KEY` (optional)
3. Deploy — Vercel auto-builds from `main` branch
4. **HTTPS required** for fullscreen/screen detection APIs

### Backend (Supabase)
1. Create a Supabase project
2. Run the migration: `supabase/migrations/001_initial_schema.sql`
3. Deploy Edge Functions:
   ```bash
   supabase functions deploy generate-lab
   supabase functions deploy inspect-interrogate
   supabase functions deploy final-verdict
   ```
4. Set secrets for Edge Functions:
   ```bash
   supabase secrets set OPENROUTER_API_KEY=your_key_here
   supabase secrets set OPENROUTER_MODEL=anthropic/claude-haiku-5.5
   ```

### Environment Variables Needed
- **Frontend (Vercel):**
  - `VITE_SUPABASE_URL` — your Supabase project URL
  - `VITE_SUPABASE_ANON_KEY` — your Supabase anon public key
- **Backend (Supabase secrets):**
  - `OPENROUTER_API_KEY` — OpenRouter API key (get from [openrouter.ai](https://openrouter.ai))
  - `OPENROUTER_MODEL` — LLM model ID (default: `anthropic/claude-haiku-5.5`)

---

## Hackathon Context

**Event:** Kwara AI Summit 2.0 Hackathon (Work track)  
**Location:** Ilorin Innovation Hub, Kwara State, Nigeria  
**Dates:** December 18–19, 2026  
**Deadline:** Saturday, December 19, 2026 at 13:20 (submissions close; submit by 12:45)  
**Judging criteria:** Impact 25% · Building with AI agents 25% · Innovation 20% · Feasibility 15% · Presentation 15%

**Requirements met:**
- ✅ Public GitHub repository
- ✅ Public demo link (Vercel production URL)
- ✅ README with: what it does, how to run, AI agents used, open-source used
- ✅ [`docs/AGENT_LOG.md`](docs/AGENT_LOG.md) audit trail (21 tasks logged)
- ✅ All sample data only (no real PII)

---

## Honest Limits

**What browser-based verification CAN detect:**
- Tab switches (via `visibilitychange` event)
- Fullscreen exits (via `fullscreenchange` event)
- Extended/multi-monitor setups (via `window.screen.isExtended` in Chrome/Edge)
- Paste attempts (via `onPaste` preventDefault)

**What it CANNOT reliably detect or block:**
- Mirrored screens (browser cannot see OS-level screen sharing)
- Phones filming the screen
- Advanced circumvention techniques

**The real integrity layer:** The AI Examiner asks follow-up questions about the candidate's specific answer. If someone used an external tool or copied a solution, they cannot explain their own reasoning under time pressure. This is the core verification, not just the telemetry.

---

## Future Plans (After the Summit)

1. **Vouch Agent** — autonomous agent that finds matching jobs and applies with verified proof
2. **Identity verification** — integrate with NIN (National Identity Number) and school record APIs
3. **Platform integration** — provide verification-as-a-service for Jobberman and other job platforms
4. **Kwara pilot** — partner with Kwara SMEs and Ilorin Innovation Hub to test with real employers and jobseekers
5. **Additional skills** — expand beyond Business Operations (Excel) and JavaScript Bug Fix to include data analysis, digital marketing, customer service, etc.
6. **Webcam proctoring (optional)** — face/phone detection using MediaPipe Vision (only if core demo proves valuable)

---

## License

MIT License — see [LICENSE](LICENSE) for details.

---

<p align="center">
  Built by <strong>Abiodun Olabisi</strong><br/>
  Kwara AI Summit 2.0 Hackathon · Ilorin Innovation Hub · December 2026
</p>

<p align="center">
  <a href="https://github.com/YOUR-USERNAME/vouch">GitHub</a> · 
  <a href="https://vouch.vercel.app">Live Demo</a> · 
  <a href="docs/AGENT_LOG.md">Agent Log</a>
</p>
