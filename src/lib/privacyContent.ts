// Copy for /privacy. Source: docs/LANDING_BRIEF.md. Keep "detects and flags" wording.

export interface PrivacyRow {
  topic: string
  demo: string
  production: string
}

export const privacyRows: PrivacyRow[] = [
  {
    topic: 'Data',
    demo: 'Use fictional sample data only. Profile details and extracted claims are kept in browser localStorage. When AI extraction is configured, submitted CV text is sent through a Supabase Edge Function to OpenRouter.',
    production:
      'Only what the user adds, encrypted. The user can export or delete their data at any time.',
  },
  {
    topic: 'Identity (NIN)',
    demo: 'Simulated. No NIN is sent anywhere.',
    production:
      'Checked through a licensed verification provider, with explicit consent. The NIN is never shown publicly.',
  },
  {
    topic: 'Sharing',
    demo: 'A public sample link.',
    production:
      'The user chooses public or private for each item. Sensitive items need a one-time code. Viewers can be limited to verified employers.',
  },
  {
    topic: 'AI',
    demo: 'AI calls go through our server (Supabase Edge Functions to OpenRouter). Keys are never in the browser. AI output is a suggestion with evidence, and a person can request review.',
    production:
      'The same. AI calls go through our server, keys never reach the browser, and AI output stays a suggestion with evidence that a person can ask to have reviewed.',
  },
  {
    topic: 'Lab integrity',
    demo: 'Detects and flags tab switches, fullscreen exits, extended screens and paste attempts. No video is recorded or stored. Failed attempts are never public.',
    production:
      'The same detection and flagging. No video is recorded or stored, and failed attempts stay private.',
  },
  {
    topic: 'Law',
    demo: 'This demo is designed for fictional sample data only. Do not enter real personal data.',
    production:
      'The production service will follow the Nigeria Data Protection Act 2023 (NDPA) and NDPC guidance. Minors only with parental consent (Vouch Junior, roadmap).',
  },
]

export const privacyNote =
  'This is a hackathon prototype. This page explains what the demo does today and what the production service is planned to do. It is not a final legal policy.'

export const privacyContact = 'privacy@vouch.example (sample address)'
