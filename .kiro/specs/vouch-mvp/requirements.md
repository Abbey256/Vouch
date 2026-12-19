# Requirements — Vouch MVP
Source of truth: AGENTS.md, docs/PLAN.md, docs/DESIGN.md. Sample data only. Deadline Sat 19 Dec 13:20 (freeze 10:30).

## R1 Landing page (/)
WHEN a visitor opens / THEN show a 2-line hero ("Get hired on proof." / "Not CVs."), the wallet card stack,
the Tunde story (3 lines), a big "64%" stat with source, and a "See it work. No login." CTA.
Buttons: "I'm looking for work" -> /start/person, "I'm hiring" -> /employer/880e8400-e29b-41d4-a716-446655440001. Max 4-5 sections. Works at 375px.

## R2 Wallet (/u/:slug)
WHEN opened THEN show profile header (name, headline, location, copy-link), Apple Wallet stacked Skill Cards
(tap to expand, "View evidence"), projects and endorsements. Only VERIFIED and NEEDS_REVIEW cards shown;
failed attempts never public. A newly earned card slides in with a soft glow.

## R3 Jobs + skill gap (/jobs)
WHEN viewing a job THEN show matched vs missing verified skills ("1 of 2 verified skills").
Missing skill -> "Verify <skill> now" -> /verify?skill=... . "I want this" saves an application with a proof snapshot.

## R4 Employer view (/employer/:jobId)
THEN show "N verified candidates", ranked by verified-skill match, each with cards + integrity summary.

## R5 Verify (/verify)
User picks 1 of 2 skills (Business Operations (Excel), JavaScript Bug Fix) and starts a lab session.

## R6 Lab (/lab/:sessionId), dark screen, desktop only
Pre-flight (fullscreen, single screen check, Chrome hint) -> 3-min practical task -> submit ->
2 AI questions about the user's OWN answer, 35s each, paste disabled -> verdict
(VERIFIED / NEEDS_REVIEW / NOT_VERIFIED). Not verified: "Nothing was added to your wallet. Retake available."
Small screens: "Use a laptop for verification".

## R7 AI Examiner
3 Supabase Edge Functions calling OpenRouter (env OPENROUTER_API_KEY, OPENROUTER_MODEL; default
anthropic/claude-haiku-5.5): generate-lab, inspect-interrogate, final-verdict. Strict JSON, validated.
On any failure use deterministic fallback from src/lib/fallback.ts. Key never in frontend.

## R8 Integrity telemetry
useProctorGuard detects and flags: tab hidden, window blur, fullscreen exit, paste attempts,
extended screen (guarded 'isExtended' in window.screen). Stage Demo Mode toggle. Telemetry saved on the card.
Wording: "detects and flags", never "blocks".

## R9 Data
Supabase Postgres (5 tables in AGENTS.md) with seed fallback when Supabase is unreachable.

## R10 Delivery
Public GitHub repo, README (what, how to run, AI agents/tools used incl. Kiro, Copilot, Gemini logo, Impeccable,
OpenRouter; open-source used), public demo link (Vercel production URL), docs/AGENT_LOG.md kept per task.

# Phase 3 — the real Vouch vision
Vouch = a lifelong, verified record of who you are and what you have done, run by AI agents.
"Send me your Vouch" replaces "send me your CV". Two sides: people and employers (from a barber in Ilorin
to a startup in Lagos). The lab is ONE verification module, not the product.
RULE: everything real-world (Google/Apple sign-in, NIN, school portals, CAC, employer confirmation) is
SIMULATED with sample data and labelled "Simulated in demo". Never pretend it is real. MVP is 18+;
"Vouch Junior" (under-18 with parental consent) is future-only.

## R11 Landing page (replaces R1)
Content-rich, premium, 80px section spacing. Nav: logo, For people, For employers, How it works, "Build my Vouch".
Hero "Send me your Vouch." + subline "Your verified life of work, from school to every job, in one link.
AI agents build it, check it and put it to work for you." + live-looking Vouch profile preview (Verified vs Claimed).
Sections: problem (64% stat w/ source, fake CV experience, referral-only hiring) · For people (6 tiles) ·
For employers (4 tiles) · How Vouch verifies (NIN sim, certificates, employer confirmation, AI skill lab,
endorsements; "Verified, Claimed or Needs review. Always shown honestly.") · Trust & privacy · CTA + footer.

## R12 Onboarding (/start)
Simulated sign-in -> photo initials -> NIN check (sample, simulated) -> profile auto-filled -> wallet.

## R13 CV to claims (real AI)
Edge Function extract-claims via OpenRouter (strict JSON + fallback). Each claim starts "Claimed";
skill claims offer "Prove it".

## R14 Wallet sections
Education, Work history (employer-confirmed, "Currently at ..." shown so double employment is visible),
Skills, Certificates. Every item has a status pill: Verified / Claimed / Needs review.

## R15 Career path (real AI)
Edge Function career-path: goal -> ordered steps, marking skills already verified.

## R16 Employer side
/employer/start simulated company verification -> "Verified company" badge; post job; search verified people
only; "Request Vouch". On a job, "Let my agent apply" (real AI) drafts an application from verified items only;
the user reviews before sending.
