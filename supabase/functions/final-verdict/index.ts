// Supabase Edge Function: final-verdict
// Analyzes submission, defense answers, and telemetry to produce final verification status
// Uses OpenRouter API for LLM calls

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';

const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');
const OPENROUTER_MODEL = Deno.env.get('OPENROUTER_MODEL') || 'anthropic/claude-haiku-5.5';

type VerificationStatus = 'VERIFIED' | 'FLAGGED' | 'NEEDS_REVIEW';

interface DefenseQA {
  id: string;
  question: string;
  answer: string;
  mustMention?: string;
}

interface Telemetry {
  tabExits: number;
  blurs: number;
  fullscreenExits: number;
  pasteAttempts: number;
  extendedScreen: boolean;
  stageDemoMode: boolean;
  faceIssues?: number;
  phoneHits?: number;
}

interface FinalVerdict {
  status: VerificationStatus;
  confidence: number;
  badgeSummary: string;
  transcriptSummary: string;
}

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
      },
    });
  }

  try {
    const { submission, answers, telemetry, skillName } = await req.json();

    if (!submission || typeof submission !== 'string') {
      return new Response(
        JSON.stringify({ error: 'Missing required field: submission' }),
        {
          status: 400,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        }
      );
    }

    if (!answers || !Array.isArray(answers)) {
      return new Response(
        JSON.stringify({ error: 'Missing required field: answers (must be array)' }),
        {
          status: 400,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        }
      );
    }

    if (!telemetry || typeof telemetry !== 'object') {
      return new Response(
        JSON.stringify({ error: 'Missing required field: telemetry (must be object)' }),
        {
          status: 400,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        }
      );
    }

    if (!OPENROUTER_API_KEY) {
      return new Response(
        JSON.stringify({ error: 'OpenRouter API key not configured' }),
        {
          status: 500,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        }
      );
    }

    // Build telemetry summary for context
    const integrityFlags: string[] = [];
    if (telemetry.tabExits > 0) {
      integrityFlags.push(`${telemetry.tabExits} tab exit${telemetry.tabExits > 1 ? 's' : ''}`);
    }
    if (telemetry.fullscreenExits > 0) {
      integrityFlags.push(`${telemetry.fullscreenExits} fullscreen exit${telemetry.fullscreenExits > 1 ? 's' : ''}`);
    }
    if (telemetry.pasteAttempts > 0) {
      integrityFlags.push(`${telemetry.pasteAttempts} paste attempt${telemetry.pasteAttempts > 1 ? 's' : ''}`);
    }
    if (telemetry.extendedScreen) {
      integrityFlags.push('extended screen detected');
    }
    const assessedIntegrityFlags =
      telemetry.stageDemoMode
        ? integrityFlags.filter(flag => flag !== 'extended screen detected')
        : integrityFlags;

    const telemetrySummary = [
      assessedIntegrityFlags.length > 0
        ? `Integrity concerns: ${assessedIntegrityFlags.join(', ')}`
        : 'No integrity concerns detected',
      telemetry.stageDemoMode && telemetry.extendedScreen
        ? 'Extended-screen detection is present but ignored for verdict evaluation.'
        : '',
    ]
      .filter(Boolean)
      .join(' ');

    // Build prompt for LLM
    const systemPrompt = `You are an AI Examiner for Vouch, a verified skill wallet platform. Your job is to analyze:
1. The candidate's original submission
2. Their answers to defense questions about THEIR OWN solution
3. Telemetry from the testing environment

Based on this evidence, produce a final verification verdict.

Status guidelines:
- VERIFIED: Answers demonstrate clear understanding, telemetry is clean or has minor issues
- NEEDS_REVIEW: Answers are borderline or telemetry has moderate concerns
- FLAGGED: Multiple integrity violations (2+ tab exits, extended screen + paste, etc.) OR answers show no understanding
- Stage Demo Mode never forces VERIFIED. When enabled, ignore only extended-screen detection; assess answer quality and all other telemetry normally.

You MUST respond with valid JSON only, no other text.`;

    const userPrompt = `Candidate submission:
---
${submission}
---

Defense Q&A:
${answers.map((qa: DefenseQA, i: number) => `
Q${i + 1}: ${qa.question}
A${i + 1}: ${qa.answer}
${qa.mustMention ? `(Must mention: ${qa.mustMention})` : ''}
`).join('\n')}

Telemetry: ${telemetrySummary}
${telemetry.stageDemoMode ? '(Stage Demo Mode is ON: ignore only the extended-screen flag. Use answer quality and all other telemetry to determine status.)' : ''}
${skillName ? `\nSkill: ${skillName}` : ''}

Analyze the evidence and return JSON with this exact structure:
{
  "status": "VERIFIED" | "NEEDS_REVIEW" | "FLAGGED",
  "confidence": <number 0-100>,
  "badgeSummary": "concise integrity line for the card, format: '0 tab exits · single screen · 2/2 answers'",
  "transcriptSummary": "1-2 sentences summarizing why this status was assigned, mentioning both answer quality and integrity"
}

IMPORTANT: 
- confidence should reflect both answer quality and integrity concerns
- badgeSummary must be concise and follow the format shown (tab exits · screen · answers)
- Stage Demo Mode does not determine the verdict or confidence`;

    // Call OpenRouter
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: OPENROUTER_MODEL,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.2,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenRouter API error:', errorText);
      return new Response(
        JSON.stringify({ error: 'LLM API request failed' }),
        {
          status: 500,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        }
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return new Response(
        JSON.stringify({ error: 'No content in LLM response' }),
        {
          status: 500,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        }
      );
    }

    // Parse and validate JSON
    let result: FinalVerdict;
    try {
      // Extract JSON if wrapped in markdown code blocks
      let jsonContent = content.trim();
      if (jsonContent.startsWith('```')) {
        const match = jsonContent.match(/```(?:json)?\s*\n?([\s\S]*?)\n?```/);
        if (match) {
          jsonContent = match[1];
        }
      }
      
      result = JSON.parse(jsonContent);

      // Validate required fields
      const validStatuses: VerificationStatus[] = ['VERIFIED', 'NEEDS_REVIEW', 'FLAGGED'];
      if (
        !validStatuses.includes(result.status) ||
        typeof result.confidence !== 'number' ||
        result.confidence < 0 ||
        result.confidence > 100 ||
        !result.badgeSummary ||
        typeof result.badgeSummary !== 'string' ||
        !result.transcriptSummary ||
        typeof result.transcriptSummary !== 'string'
      ) {
        throw new Error('Invalid structure: must have valid status, confidence (0-100), badgeSummary, and transcriptSummary');
      }
    } catch (parseError) {
      console.error('JSON parse/validation error:', parseError, 'Content:', content);
      return new Response(
        JSON.stringify({ error: 'Invalid JSON response from LLM' }),
        {
          status: 500,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        }
      );
    }

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (error) {
    console.error('Edge function error:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      }
    );
  }
});
