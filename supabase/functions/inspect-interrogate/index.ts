// Supabase Edge Function: inspect-interrogate
// Analyzes submission and generates two defense questions
// Uses Groq through a server-side API key

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { generateGroqJson, isGroqConfigured, isRecord } from '../_shared/groq.ts';

interface InspectQuestion {
  id: string;
  question: string;
  mustMention: string;
}

interface InspectResult {
  initialScore: number;
  feedback: string;
  questions: InspectQuestion[];
}

function isInspectQuestion(value: unknown): value is InspectQuestion {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    value.id.trim().length > 0 &&
    typeof value.question === 'string' &&
    value.question.trim().length > 0 &&
    typeof value.mustMention === 'string' &&
    value.mustMention.trim().length > 0
  );
}

function isInspectResult(value: unknown): value is InspectResult {
  return (
    isRecord(value) &&
    typeof value.initialScore === 'number' &&
    Number.isFinite(value.initialScore) &&
    value.initialScore >= 0 &&
    value.initialScore <= 100 &&
    typeof value.feedback === 'string' &&
    value.feedback.trim().length > 0 &&
    Array.isArray(value.questions) &&
    value.questions.length === 2 &&
    value.questions.every(isInspectQuestion)
  );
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
    const { brokenArtifact, submission, skillName } = await req.json();

    if (!brokenArtifact || typeof brokenArtifact !== 'string') {
      return new Response(
        JSON.stringify({ error: 'Missing required field: brokenArtifact' }),
        {
          status: 400,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        }
      );
    }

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

    if (!isGroqConfigured()) {
      return new Response(
        JSON.stringify({ error: 'Groq API key is not configured' }),
        {
          status: 503,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        }
      );
    }

    // Build prompt for LLM
    const systemPrompt = `You are an AI Examiner for Vouch, a verified skill wallet platform. Your job is to:
1. Assess the candidate's submission and assign an initial score (0-100)
2. Provide brief constructive feedback
3. Generate EXACTLY 2 defense questions that test whether the candidate truly understands THEIR OWN ANSWER

Defense questions MUST:
- Ask about the candidate's specific solution (not generic questions)
- Test conceptual understanding, not recall
- Be answerable in 30-40 seconds of typing
- Each have a "mustMention" keyword that indicates core understanding
- Be phrased conversationally ("Walk me through...", "In your own words...", "Why did you...")

You MUST respond with valid JSON only, no other text.`;

    const userPrompt = `The candidate was given this broken artifact to fix:
---
${brokenArtifact}
---

Here is their submission:
---
${submission}
---

${skillName ? `Skill being tested: ${skillName}\n` : ''}

Analyze the submission and return JSON with this exact structure:
{
  "initialScore": <number 0-100>,
  "feedback": "brief constructive feedback on their fix (2-3 sentences)",
  "questions": [
    {
      "id": "q1",
      "question": "first defense question about their specific solution",
      "mustMention": "key concept word they must mention to show understanding"
    },
    {
      "id": "q2",
      "question": "second defense question that probes deeper",
      "mustMention": "another key concept word"
    }
  ]
}

IMPORTANT: Return exactly 2 questions, no more, no less.`;

    let response: unknown;
    try {
      response = await generateGroqJson({
        systemPrompt,
        userPrompt,
        responseSchema: {
          type: 'object',
          required: ['initialScore', 'feedback', 'questions'],
          properties: {
            initialScore: { type: 'number' },
            feedback: { type: 'string' },
            questions: {
              type: 'array',
              minItems: 2,
              maxItems: 2,
              items: {
                type: 'object',
                required: ['id', 'question', 'mustMention'],
                properties: {
                  id: { type: 'string' },
                  question: { type: 'string' },
                  mustMention: { type: 'string' },
                },
              },
            },
          },
        },
        temperature: 0.2,
        maxOutputTokens: 800,
      });
    } catch (error) {
      console.error('Groq interrogation request failed:', error instanceof Error ? error.message : 'Unknown error');
      return new Response(
        JSON.stringify({ error: 'Groq interrogation request failed' }),
        {
          status: 502,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        }
      );
    }

    if (!isInspectResult(response)) {
      return new Response(
        JSON.stringify({ error: 'Groq returned an invalid interrogation result' }),
        {
          status: 502,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        },
      );
    }

    return new Response(JSON.stringify(response), {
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
