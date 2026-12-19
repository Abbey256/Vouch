# Design — Vouch MVP
Follow docs/DESIGN.md exactly (Apple Wallet cards, Inter, #F5F5F7 / #1D1D1F / accent #0F7B5F, glass only on
nav/sheets/lab bar/action bar, lucide icons, framer-motion springs, no emojis, no gradients except logo).
Logo: /vouch-mark.png (nav), /favicon-32.png, /apple-touch-icon.png, docs/assets/vouch-logo-transparent.png.

## Architecture
React (Vite, TS) on Vercel -> src/lib/api.ts -> Supabase (Postgres + Edge Functions) -> OpenRouter.
api.ts tries Supabase; on error returns data from src/lib/seed.ts / src/lib/fallback.ts so the demo never breaks.
In-memory/localStorage store for new cards and applications when offline.

## Files
src/app: Home, Wallet, Verify, Lab, Jobs, Employer
src/components: SkillCard, CardStack, IntegrityBadge, CountdownRing, EvidenceSheet, NavBar
src/hooks: useProctorGuard (useVisionGuard optional, Saturday only)
src/lib: types, seed, api, fallback, supabase, utils
supabase/migrations/001_initial_schema.sql ; supabase/functions/{generate-lab,inspect-interrogate,final-verdict}

## Key types
SkillVerification { id, profileId, skillName, labPrompt, submission, defenseQA, telemetry, score,
status: 'VERIFIED'|'NEEDS_REVIEW'|'NOT_VERIFIED', verifiedAt }
Telemetry { tabExits, blurs, fullscreenExits, pasteAttempts, extendedScreen, stageDemoMode }

## Demo loop
/ -> /start/person -> /u/:slug (fresh wallet) -> /jobs (gap: Excel) -> /verify -> /lab -> verdict -> wallet (new card glows)
-> /jobs "I want this" -> /employer/880e8400-e29b-41d4-a716-446655440001 (3 verified candidates).
