# DESIGN.md — Vouch design system (LOCKED)

Direction: Apple Wallet cards + Apple Human Interface principles + restrained glass (Apple "materials").
Feel: calm, premium, trustworthy. The Verified Skill Card is the hero. Everything else is quiet.

## Apple principles to follow
1. Clarity: one clear purpose per screen, large readable type, generous white space.
2. Deference: content (cards, proof) first; UI chrome is light, translucent and out of the way.
3. Depth: layered surfaces (background -> glass bars -> cards) and gentle motion show hierarchy.
4. Consistency: same spacing, radius, icons and button styles everywhere.

## Brand / logo
Official logo: docs/assets/vouch-logo.jpeg (stacked-card check mark, teal -> green, on near-black).
Logo colours: Teal #0E7A8A -> Green #1DBF84, background #0B1117. The gradient is allowed IN THE LOGO ONLY.
Use the logo in: nav bar (small), Home hero, favicon, README, slides. Headline: "Get hired on proof, not CVs." (logo image still reads "Verified Skill Wallet"; fine as product descriptor).
Main headline is now "Send me your Vouch." (see .kiro/specs R11).

## v2 refinements (18 Dec, from a reference UI kit — borrow ideas, not the template)
1. Fonts: **Sora** (600/700) for headings and big numbers; **Inter** stays for body and UI text.
   Load both from Google Fonts in index.html. No other fonts.
2. Dark hero card at the top of the wallet (/u/:slug) and the landing preview: background #0B1117,
   radius 22px, white text. Shows avatar initials, name, headline, location, "NIN verified (simulated)"
   pill, and 3 numbers (verified items · claimed items · Vouch score). Light skill cards sit below it.
3. Content density: every screen shows real sample information. No empty sections. Section spacing on
   desktop is 80px max (not 120). Each card shows at least title, status pill and one detail line.
4. Colour stays Vouch green (#0F7B5F accent, logo teal/green). Do NOT use the copper/brown of the reference.

## Tokens
- Font: Inter (400/500/600), fallback -apple-system, "SF Pro Display", system-ui.
  Sizes: 12, 14, 16, 20, 28, 40. Display sizes 56 and 96 allowed ONLY on the landing page (hero headline, big stat). Headings letter-spacing -0.02em.
- Background #F5F5F7 (Apple light grey) · Surface #FFFFFF · Border rgba(0,0,0,0.08)
- Text #1D1D1F · Muted #6E6E73
- Accent (verified + primary button) #0F7B5F · hover #0B5F49 · soft #E7F3EF
- Warning #B45309 · Danger/flag #B42318 (cheating flags only)
- Lab screen (dark): bg #0B0B0C, glass surface rgba(28,28,30,0.72), text #F5F5F7
- Radius: 12px buttons/inputs · 18px cards · 22px Skill Cards (credit-card ratio 1.586:1) · 999px pills
- Spacing: 8px scale (4, 8, 16, 24, 32, 48, 64). Max content width 1100px.
- Shadow: 0 1px 2px rgba(0,0,0,.04), 0 10px 30px rgba(0,0,0,.08). Nothing heavier.

## Glass (Apple-style materials) — USE ONLY HERE
Glass recipe: background rgba(255,255,255,0.65); backdrop-filter: blur(20px) saturate(180%);
border 1px solid rgba(255,255,255,0.5); light shadow. Dark version: rgba(28,28,30,0.72).
Allowed ONLY on: top nav bar, bottom/mobile tab bar, modals/sheets, lab status bar,
the floating "I want this" action bar. NOT on body text areas or forms (readability first).
Always provide a solid fallback when backdrop-filter is unsupported.

## Wallet & Skill Cards (Apple Wallet style)
- Cards stack like Apple Wallet: overlapping vertically (each card shows its top ~64px),
  tap/click to lift and expand a card (framer-motion layout animation).
- Each Skill Card has a rich solid colour with a SUBTLE same-hue sheen (2 close shades, top-left
  highlight). Card palette (one per skill): Green #0F7B5F, Ink #1D1D1F, Ocean #0B4F6C,
  Clay #8A4B2A, Plum #4B2E5A. White text on cards.
- Card layout: top-left skill name (20/600), top-right "Verified" pill (check icon); middle score
  (40/600); bottom row: verified date · integrity line ("0 tab exits · single screen · 2/2 answers");
  bottom-right small "VOUCH" wordmark.
- Flagged/needs-review cards: grey card with amber/red pill, never green.
- New card moment: card slides up into the stack with a soft glow (400ms) — the demo's hero shot.

## Components
- shadcn/ui only (Button, Card, Badge, Dialog/Sheet, Tabs, Progress, Tooltip, Input, Textarea).
- Icons: lucide-react, stroke 1.5. NO emojis anywhere.
- Buttons: primary = solid green pill; secondary = white/glass with border. One primary per screen.
- Segmented controls (Apple-style) for tabs like Skills / Projects / Endorsements.

## Motion (framer-motion)
- Spring: stiffness 300, damping 30. Page fade 200ms. Card expand/stack and new-card glow only.
- Countdown: smooth circular ring. No bounce, parallax or confetti.

## Forbidden
Purple/blue "AI" gradients, rainbow or neon colours, glass on everything, heavy blur on text,
emojis, stock illustrations, more than one accent colour, random new colours or fonts.

## Responsive
Every screen works at 375px (employers open links on phones). Wallet is mobile-first like the
iPhone Wallet app. Lab is desktop-only: show "Use a laptop for verification" on small screens.
