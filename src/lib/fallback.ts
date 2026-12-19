// Deterministic fallback responses for AI Examiner functions
// Used when network is unavailable or LLM calls fail

import type {
  LabTemplate,
  InspectResult,
  FinalVerdict,
  Telemetry,
  VerificationStatus,
  ExtractedClaim,
} from './types';

/**
 * Fallback for generate-lab Edge Function
 * Returns a realistic lab template based on skill name
 */
export function generateLabFallback(skill: string): LabTemplate {
  const skillLower = skill.toLowerCase();

  if (skillLower.includes('excel') || skillLower.includes('operations')) {
    return {
      skillName: 'Business Operations (Excel)',
      taskTitle: 'Fix Revenue Forecast Formula',
      scenario:
        'You are helping a small retail business in Ilorin. The owner prepared a quarterly revenue forecast in Excel, but the totals are wrong. Find and fix the error so the Q1 Total matches the sum of January through March.',
      brokenArtifact: `Month,Revenue,Expenses,Profit
January,450000,280000,=B2-C2
February,520000,310000,=B3-C3
March,490000,295000,=B4-C4
Q1 Total,=SUM(B2:B3),=SUM(C2:C3),=B5-C5`,
      rubric: [
        'Correctly identified the range error in SUM formula',
        'Fixed Q1 Total to include all three months (B2:B4, not B2:B3)',
        'Verified that profit calculations are consistent',
        'Provided clear explanation of the fix',
      ],
      expectedConcept: 'Excel range references and SUM function syntax',
      timeLimit: 180,
    };
  }

  if (skillLower.includes('javascript') || skillLower.includes('js') || skillLower.includes('bug')) {
    return {
      skillName: 'JavaScript Bug Fix',
      taskTitle: 'Fix Cart Total Calculator',
      scenario:
        'An e-commerce site has a bug in the shopping cart. When customers add items, the total price is incorrect. Find and fix the bug so the cart displays the correct total.',
      brokenArtifact: `function calculateCartTotal(items) {
  let total = 0;
  for (let i = 0; i <= items.length; i++) {
    total += items[i].price * items[i].quantity;
  }
  return total;
}

// Test case
const cart = [
  { name: 'Shirt', price: 2500, quantity: 2 },
  { name: 'Shoes', price: 8000, quantity: 1 },
];
console.log(calculateCartTotal(cart)); // Should be 13000`,
      rubric: [
        'Identified the off-by-one error in the loop condition',
        'Changed <= to < in the for loop (or used items.length - 1)',
        'Explained why the original code caused an error',
        'Verified the fix produces correct output',
      ],
      expectedConcept: 'Array indexing and loop boundaries',
      timeLimit: 180,
    };
  }

  // Generic fallback for unknown skills
  return {
    skillName: skill,
    taskTitle: 'Practical Task',
    scenario:
      'Complete the following practical task to demonstrate your understanding of the core concepts.',
    brokenArtifact: 'Task details would be provided here.',
    rubric: [
      'Demonstrated understanding of key concepts',
      'Provided clear and correct solution',
      'Explained reasoning effectively',
    ],
    expectedConcept: 'Core principles of ' + skill,
    timeLimit: 180,
  };
}

/**
 * Fallback for inspect-interrogate Edge Function
 * Generates realistic defense questions based on the submission
 */
export function inspectInterrogateFallback(
  brokenArtifact: string,
  submission: string
): InspectResult {
  const submissionLower = submission.toLowerCase();

  // Check if this looks like an Excel task
  if (brokenArtifact.includes('SUM') || brokenArtifact.includes('Revenue')) {
    const hasCorrectFix =
      submissionLower.includes('b2:b4') || submissionLower.includes('sum(b2:b4)');

    return {
      initialScore: hasCorrectFix ? 72 : 45,
      feedback: hasCorrectFix
        ? 'You identified the SUM range issue correctly. The original formula only summed January and February, missing March.'
        : 'Your submission shows some understanding, but the core issue with the SUM formula range may not be fully addressed.',
      questions: [
        {
          id: 'q1',
          question:
            'In your own words, explain what happens when you use =SUM(B2:B3) instead of =SUM(B2:B4) in the Q1 Total row. Why does this cause the wrong result?',
          mustMention: 'range',
        },
        {
          id: 'q2',
          question:
            'If you added a new row for April revenue, how would you update the Q1 Total formula to become a Full Year Total that includes all months?',
          mustMention: 'sum',
        },
      ],
    };
  }

  // Check if this looks like a JavaScript task
  if (brokenArtifact.includes('function') || brokenArtifact.includes('items.length')) {
    const hasCorrectFix =
      (submissionLower.includes('i <') && !submissionLower.includes('i <=')) ||
      submissionLower.includes('off-by-one');

    return {
      initialScore: hasCorrectFix ? 75 : 48,
      feedback: hasCorrectFix
        ? 'You correctly identified the loop boundary issue. Using <= instead of < causes the loop to access an undefined array element.'
        : 'Your submission shows some JavaScript knowledge, but the root cause of the bug may need clearer explanation.',
      questions: [
        {
          id: 'q1',
          question:
            'Walk me through what happens in the last iteration of the loop with the original code (i <= items.length). What is the value of i, and what does items[i] return?',
          mustMention: 'undefined',
        },
        {
          id: 'q2',
          question:
            'Why does JavaScript array indexing start at 0, and how does that relate to the bug you just fixed?',
          mustMention: 'zero',
        },
      ],
    };
  }

  // Generic fallback
  return {
    initialScore: 60,
    feedback:
      'Your submission demonstrates basic understanding. The follow-up questions will help verify your grasp of the underlying concepts.',
    questions: [
      {
        id: 'q1',
        question: 'Explain the main issue you identified in the original artifact and how you fixed it.',
        mustMention: 'error',
      },
      {
        id: 'q2',
        question:
          'If you encountered a similar problem in a real work scenario, what would be your approach to debugging it?',
        mustMention: 'test',
      },
    ],
  };
}

/**
 * Fallback for final-verdict Edge Function
 * Determines verification status based on telemetry and submission quality
 */
export function finalVerdictFallback(
  _submission: string,
  answers: Array<{ id: string; answer: string }>,
  telemetry: Telemetry
): FinalVerdict {
  // Calculate integrity flags
  const integrityFlags: string[] = [];
  let confidencePenalty = 0;

  if (telemetry.tabExits > 0) {
    integrityFlags.push(`${telemetry.tabExits} tab exit${telemetry.tabExits > 1 ? 's' : ''}`);
    confidencePenalty += telemetry.tabExits * 15;
  }

  if (telemetry.fullscreenExits > 0) {
    integrityFlags.push('fullscreen exit');
    confidencePenalty += 10;
  }

  if (telemetry.pasteAttempts > 0) {
    integrityFlags.push(`${telemetry.pasteAttempts} paste attempt${telemetry.pasteAttempts > 1 ? 's' : ''}`);
    confidencePenalty += telemetry.pasteAttempts * 10;
  }

  if (telemetry.extendedScreen) {
    integrityFlags.push('extended screen detected');
    if (!telemetry.stageDemoMode) confidencePenalty += 15;
  }

  // Assess answer quality (simple heuristic)
  const answersText = answers.map((a) => a.answer.toLowerCase()).join(' ');
  const hasSubstance =
    answersText.length > 100 && answers.every((a) => a.answer.trim().length > 20);

  // Determine status
  let status: VerificationStatus;
  let confidence: number;

  const effectiveFlags =
    telemetry.stageDemoMode && telemetry.extendedScreen
      ? integrityFlags.length - 1
      : integrityFlags.length;
  const effectiveTabExits = telemetry.tabExits;
  const effectiveConfidencePenalty = confidencePenalty;

  if (effectiveFlags >= 3 || effectiveTabExits >= 2) {
    status = 'FLAGGED';
    confidence = Math.max(30, 85 - effectiveConfidencePenalty);
  } else if (effectiveFlags > 0 && !hasSubstance) {
    status = 'NEEDS_REVIEW';
    confidence = Math.max(45, 70 - effectiveConfidencePenalty);
  } else if (!hasSubstance) {
    status = 'NEEDS_REVIEW';
    confidence = 55;
  } else if (effectiveFlags > 0) {
    status = 'NEEDS_REVIEW';
    confidence = Math.max(60, 80 - effectiveConfidencePenalty);
  } else {
    status = 'VERIFIED';
    confidence = 88;
  }

  // Build badge summary (integrity line)
  const badgeParts: string[] = [];
  if (telemetry.tabExits === 0) {
    badgeParts.push('0 tab exits');
  } else {
    badgeParts.push(`${telemetry.tabExits} tab exit${telemetry.tabExits > 1 ? 's' : ''}`);
  }

  if (!telemetry.extendedScreen) {
    badgeParts.push('single screen');
  } else {
    badgeParts.push('extended screen');
  }

  badgeParts.push(`${answers.length}/${answers.length} answers`);

  const badgeSummary = badgeParts.join(' · ');

  // Build transcript summary
  let transcriptSummary = '';

  if (status === 'VERIFIED') {
    transcriptSummary =
      'Candidate demonstrated solid understanding of the problem and provided clear explanations during defense questions.';
    const assessedFlags = telemetry.stageDemoMode
      ? integrityFlags.filter(flag => flag !== 'extended screen detected')
      : integrityFlags;
    if (assessedFlags.length > 0) {
      transcriptSummary += ` Minor integrity concerns noted (${assessedFlags.join(', ')}) but overall evidence supports verification.`;
    } else {
      transcriptSummary += ' No integrity concerns detected.';
    }
  } else if (status === 'FLAGGED') {
    const assessedFlags = telemetry.stageDemoMode
      ? integrityFlags.filter(flag => flag !== 'extended screen detected')
      : integrityFlags;
    transcriptSummary = `Multiple integrity concerns detected: ${assessedFlags.join(', ')}. `;
    transcriptSummary +=
      'The submission shows knowledge but the testing environment was significantly compromised.';
  } else {
    // NEEDS_REVIEW
    const assessedFlags = telemetry.stageDemoMode
      ? integrityFlags.filter(flag => flag !== 'extended screen detected')
      : integrityFlags;
    if (assessedFlags.length > 0) {
      transcriptSummary = `Integrity concerns noted: ${assessedFlags.join(', ')}. `;
    } else {
      transcriptSummary = 'No integrity issues detected. ';
    }

    if (!hasSubstance) {
      transcriptSummary +=
        'Defense answers were brief or lacked depth. Additional verification recommended.';
    } else {
      transcriptSummary += 'Submission quality is borderline. Human review recommended.';
    }
  }

  if (telemetry.stageDemoMode && telemetry.extendedScreen) {
    transcriptSummary += ' Extended-screen detection was ignored in Stage Demo Mode.';
  }

  return {
    status,
    confidence,
    badgeSummary,
    transcriptSummary,
  };
}

export function extractClaimsFallback(cvText: string): ExtractedClaim[] {
  const claims: ExtractedClaim[] = [];
  const sectionPattern =
    /(?:^|\s)(education|work|experience|skills?|character|qualities|personal qualities)\s*:\s*([\s\S]*?)(?=\s+(?:education|work|experience|skills?|character|qualities|personal qualities)\s*:|$)/gi;

  for (const section of cvText.matchAll(sectionPattern)) {
    const label = section[1].toLowerCase();
    const value = section[2].trim();
    if (!value) continue;

    const category: ExtractedClaim['category'] =
      label === 'education'
        ? 'education'
        : label === 'work' || label === 'experience'
          ? 'work'
          : label === 'character' || label.includes('qualit')
            ? 'character'
            : 'skill';

    const entries =
      category === 'skill'
        ? value.split(/[,;|]/).map((entry) => entry.trim()).filter(Boolean)
        : [value];

    for (const entry of entries) {
      const skillName =
        category !== 'skill'
          ? null
          : /business operations\s*\(excel\)|\bexcel\b/i.test(entry)
            ? 'Business Operations (Excel)'
            : /javascript bug fix/i.test(entry)
              ? 'JavaScript Bug Fix'
              : null;

      claims.push({
        id: `claim-${claims.length + 1}`,
        category,
        title:
          category === 'education'
            ? 'Education'
            : category === 'work'
              ? 'Experience'
              : category === 'character'
                ? 'Character'
                : (skillName ?? entry).slice(0, 120),
        description: entry.slice(0, 500),
        skillName,
        status: 'CLAIMED',
      });
    }
  }

  return claims.slice(0, 20);
}
