# LANDING_BRIEF.md — Landing page + Privacy page (Task 21)
Follow AGENTS.md and docs/DESIGN.md (incl. v2: Sora headings, Inter body, dark hero card, green accent,
80px max section spacing, content-dense). Icons: lucide-react only. Motion + charts: framer-motion + plain
SVG only (NO new chart library). Sample data only. Every simulated feature labelled "Simulated in demo".

Audience: human judges AND an AI reviewer reading the page/README. So every section must state clearly
WHAT it is, WHO it helps, and WHAT WORKS IN THE DEMO vs WHAT IS ROADMAP. No vague slogans.

## Sections (src/app/Home.tsx)
1. Nav (glass): logo, For people, For employers, How it works, Roadmap, Privacy, button "Build my Vouch".
2. Hero: "Send me your Vouch." / subline "Your verified life of work, from school to every job, in one link.
   AI agents build it, check it and put it to work for you." Buttons: "Build my Vouch" (/start or /u/tunde-ade),
   "I'm hiring" (/employer/<first real job id>). Right: dark hero card preview (initials, name, "NIN verified
   (simulated)", 3 numbers) + 3 stacked skill cards + list with Verified / Claimed pills.
3. The problem (animated stats, framer-motion count-up + SVG):
   - Donut chart: 64% of Nigerian graduates unemployed — source: Jobberman & Mastercard Foundation, Dec 2026.
   - Bar: 38.5% of 19,368 AI-led interviews flagged for cheating — source: Fabric (Jul 2025–Jan 2026).
   - Text tile: "Hiring by referral only" (no number; do not invent one).
   ONLY these sourced numbers. Never invent statistics.
4. How Vouch works (animated 4-step timeline): Build (agent sets up profile) -> Prove (claims become verified via
   AI lab, records, employer confirmation) -> Share ("Send me your Vouch" link) -> Get hired (match + agent apply).
5. For people (6 tiles): agent-built profile · CV turned into proven claims · school-to-PhD records ·
   employer-confirmed work history + "currently at" · career path ("I want to be an AI engineer") · agent applies
   with proof. Each tile has a small tag: "Live in demo" or "Simulated" or "Roadmap" (be accurate).
6. For employers: "From a barber in Ilorin to a startup in Lagos." 4 tiles: verified company badge · post a job ·
   search verified people only · team record you can trust. Small SVG bar showing a SAMPLE ranked shortlist
   (labelled "Sample data").
7. How the AI agents work (transparency): diagram of the agents — Examiner (generate task -> question your own
   answer -> verdict), Claims agent (CV -> claims), Career agent, Apply agent. State: "AI suggests, evidence
   decides. Low confidence goes to Needs review, never to a pass." Show 3 statuses: Verified / Claimed / Needs review.
8. Vision, goal & roadmap (vertical timeline, animated on scroll):
   - Goal: replace "send me your CV" with "send me your Vouch" across Nigeria, then Africa.
   - Now (hackathon MVP): wallet, AI skill lab, skill gap, apply with proof, employer shortlist.
   - Q1 2027: real Google/Apple sign-in, Supabase auth, pilot with Kwara SMEs and Ilorin Innovation Hub trainees.
   - Q2 2027: NIN verification via a licensed provider, certificate checks via official portals, CAC company checks.
   - Later: employer-confirmed work history network, Vouch Junior (under-18 with parental consent), API for job
     platforms. Label all of these "Roadmap".
9. Trust & privacy summary: failures never public · you control who sees what · codes for sensitive items ·
   demo uses sample data only. Link to /privacy.
10. Final CTA "Start building your Vouch" + footer (Kwara AI Summit 2.0 · Work track · Built with AI agents ·
    links: GitHub, Privacy).

## /privacy page (src/app/Privacy.tsx, add route in App.tsx) — two clear columns/tabs
"In this demo" vs "In production (planned)":
- Data: demo = fictional sample data only, nothing real collected, stored in browser/localStorage and a demo
  database | production = only what the user adds, encrypted, user can export or delete anytime.
- Identity (NIN): demo = simulated, no NIN is sent anywhere | production = via a licensed verification provider,
  with explicit consent, NIN never shown publicly.
- Sharing: demo = public sample link | production = user chooses public/private per item; sensitive items need a
  one-time code; viewers can be verified employers only.
- AI: demo/production = AI calls go through our server (Supabase Edge Functions → OpenRouter); keys never in the
  browser; AI output is a suggestion with evidence, a person can request review.
- Lab integrity: detects and flags tab switches, fullscreen exits, extended screens, paste; no video is recorded or
  stored. Failed attempts are never public.
- Law: production will follow the Nigeria Data Protection Act 2023 (NDPA) and NDPC guidance; minors only with
  parental consent (Vouch Junior, roadmap).
- Contact placeholder: privacy@vouch.example (sample).
Add a note at the top: "This is a hackathon prototype. This page explains what the demo does today and what the
production service is planned to do. It is not a final legal policy."

## Done when
npm run build passes, 375px works, no invented numbers, every feature tagged accurately, log row with ME: ?.
