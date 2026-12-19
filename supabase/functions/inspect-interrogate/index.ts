// Supabase Edge Function: inspect-interrogate
// Analyzes submission and generates two defense questions
// Uses OpenRouter API for LLM calls

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';

const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');
const OPENROUTER_MODEL = Deno.env.get('OPENROUTER_MODEL') || 'anthropic/claude-haiku-5.5';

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
        max_tokens: 800,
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
    let result: InspectResult;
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
      if (
        typeof result.initialScore !== 'number' ||
        result.initialScore < 0 ||
        result.initialScore > 100 ||
        !result.feedback ||
        !Array.isArray(result.questions) ||
        result.questions.length !== 2
      ) {
        throw new Error('Invalid structure: must have initialScore (0-100), feedback, and exactly 2 questions');
      }

      // Validate each question
      for (const q of result.questions) {
        if (!q.id || !q.question || !q.mustMention) {
          throw new Error('Each question must have id, question, and mustMention fields');
        }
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
