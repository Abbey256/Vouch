// Supabase Edge Function: generate-lab
// Generates a practical lab task template for skill verification
// Uses Groq through a server-side API key

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { generateGroqJson, isGroqConfigured, isRecord } from '../_shared/groq.ts';

interface LabTemplate {
  skillName: string;
  taskTitle: string;
  scenario: string;
  brokenArtifact: string;
  rubric: string[];
  expectedConcept: string;
  timeLimit: number;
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
    const { skill } = await req.json();

    if (!skill || typeof skill !== 'string') {
      return new Response(
        JSON.stringify({ error: 'Missing required field: skill' }),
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
    const systemPrompt = `You are an AI Examiner for Vouch, a verified skill wallet platform. Your job is to generate practical, realistic lab tasks that test whether a candidate truly understands a skill.

The task MUST:
1. Be completable in 3 minutes by someone who knows the skill
2. Use a realistic Nigerian work scenario (small business in Ilorin, Lagos startup, etc.)
3. Include a "broken artifact" (buggy code, wrong formula, flawed process) that the candidate must fix
4. Test conceptual understanding, not just syntax or tools
5. Have a clear, objective rubric
6. Be appropriate for entry-level to mid-level professionals

You MUST respond with valid JSON only, no other text.`;

    const userPrompt = `Generate a practical lab task for the skill: "${skill}"

Return JSON with this exact structure:
{
  "skillName": "the skill name, cleaned up",
  "taskTitle": "short action title (e.g., 'Fix Revenue Forecast Formula')",
  "scenario": "realistic 2-3 sentence Nigerian work scenario explaining the context",
  "brokenArtifact": "the actual artifact (code, formula, etc.) they must fix",
  "rubric": ["clear success criterion 1", "criterion 2", "criterion 3", "criterion 4"],
  "expectedConcept": "the core concept being tested (e.g., 'Excel range references')",
  "timeLimit": 180
}`;

    let response: unknown;
    try {
      response = await generateGroqJson({
        systemPrompt,
        userPrompt,
        responseSchema: {
          type: 'object',
          required: ['skillName', 'taskTitle', 'scenario', 'brokenArtifact', 'rubric', 'expectedConcept', 'timeLimit'],
          properties: {
            skillName: { type: 'string' },
            taskTitle: { type: 'string' },
            scenario: { type: 'string' },
            brokenArtifact: { type: 'string' },
            rubric: { type: 'array', items: { type: 'string' } },
            expectedConcept: { type: 'string' },
            timeLimit: { type: 'integer' },
          },
        },
        temperature: 0.2,
        maxOutputTokens: 1500,
      });
    } catch (error) {
      console.error('Groq lab generation failed:', error instanceof Error ? error.message : 'Unknown error');
      return new Response(
        JSON.stringify({ error: 'Groq lab generation failed' }),
        {
          status: 502,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        }
      );
    }

    if (
      !isRecord(response) ||
      typeof response.skillName !== 'string' ||
      typeof response.taskTitle !== 'string' ||
      typeof response.scenario !== 'string' ||
      typeof response.brokenArtifact !== 'string' ||
      !Array.isArray(response.rubric) ||
      response.rubric.length !== 4 ||
      !response.rubric.every((item) => typeof item === 'string' && item.trim().length > 0) ||
      typeof response.expectedConcept !== 'string' ||
      response.timeLimit !== 180
    ) {
      return new Response(
        JSON.stringify({ error: 'Groq returned a lab task with an invalid shape' }),
        {
          status: 502,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        },
      );
    }

    const labTemplate: LabTemplate = {
      skillName: response.skillName,
      taskTitle: response.taskTitle,
      scenario: response.scenario,
      brokenArtifact: response.brokenArtifact,
      rubric: response.rubric,
      expectedConcept: response.expectedConcept,
      timeLimit: response.timeLimit,
    };

    return new Response(JSON.stringify(labTemplate), {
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
