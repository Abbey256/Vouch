// Supabase Edge Function: generate-lab
// Generates a practical lab task template for skill verification
// Uses OpenRouter API for LLM calls

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';

const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');
const OPENROUTER_MODEL = Deno.env.get('OPENROUTER_MODEL') || 'anthropic/claude-haiku-5.5';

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
        max_tokens: 1500,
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
    let labTemplate: LabTemplate;
    try {
      // Extract JSON if wrapped in markdown code blocks
      let jsonContent = content.trim();
      if (jsonContent.startsWith('```')) {
        const match = jsonContent.match(/```(?:json)?\s*\n?([\s\S]*?)\n?```/);
        if (match) {
          jsonContent = match[1];
        }
      }
      
      labTemplate = JSON.parse(jsonContent);

      // Validate required fields
      if (
        !labTemplate.skillName ||
        !labTemplate.taskTitle ||
        !labTemplate.scenario ||
        !labTemplate.brokenArtifact ||
        !Array.isArray(labTemplate.rubric) ||
        !labTemplate.expectedConcept ||
        typeof labTemplate.timeLimit !== 'number'
      ) {
        throw new Error('Missing required fields in LLM response');
      }
    } catch (parseError) {
      console.error('JSON parse error:', parseError, 'Content:', content);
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
