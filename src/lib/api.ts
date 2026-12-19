// API helper functions for Vouch MVP
// Uses sample data and validated Edge Function calls with deterministic fallbacks.

import { profiles, walletItems, skillVerifications, jobs } from './seed';
import type { Profile, WalletItem, SkillVerification, Job, Application, EmployerCandidateSnapshot, LabTemplate, InspectResult, FinalVerdict, DefenseQA, Telemetry, ExtractedClaim } from './types';
import { supabase, isSupabaseConfigured } from './supabase';
import { generateLabFallback, inspectInterrogateFallback, finalVerdictFallback, extractClaimsFallback } from './fallback';
import { readOnboardingData } from './onboarding';

const skillVerificationStorageKey = 'vouch.skillVerifications';
const localApplications: Application[] = [];

function isStoredSkillVerification(value: unknown): value is SkillVerification {
  if (typeof value !== 'object' || value === null) return false;
  const verification = value as Record<string, unknown>;
  return (
    typeof verification.id === 'string' &&
    typeof verification.profile_id === 'string' &&
    typeof verification.skill_name === 'string' &&
    typeof verification.lab_prompt === 'string' &&
    typeof verification.user_submission === 'string' &&
    Array.isArray(verification.defense_qa_json) &&
    typeof verification.telemetry_json === 'object' &&
    verification.telemetry_json !== null &&
    typeof verification.score === 'number' &&
    (verification.status === 'VERIFIED' ||
      verification.status === 'FLAGGED' ||
      verification.status === 'NEEDS_REVIEW') &&
    typeof verification.verified_at === 'string'
  );
}

function readStoredSkillVerifications(): SkillVerification[] {
  const stored = window.localStorage.getItem(skillVerificationStorageKey);
  if (!stored) return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(stored);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    console.error('Saved skill verification data is not valid JSON.', error);
    throw new Error('Saved skill data is invalid. Reset the demo and try again.');
  }

  if (!Array.isArray(parsed) || !parsed.every(isStoredSkillVerification)) {
    console.error('Saved skill verification data has an invalid shape.');
    throw new Error('Saved skill data is invalid. Reset the demo and try again.');
  }

  return parsed;
}

export function getCurrentPersonProfile(): Profile | null {
  const onboarding = readOnboardingData();
  if (!onboarding || onboarding.role !== 'person') return null;

  return {
    id: `demo-person-${onboarding.slug}`,
    slug: onboarding.slug,
    full_name: onboarding.fullName,
    headline: onboarding.careerGoal || 'Vouch profile',
    location: onboarding.location,
    bio: '',
    avatar_initials: onboarding.initials,
  };
}

export function getPersonClaims(profileId: string): ExtractedClaim[] {
  const profile = getCurrentPersonProfile();
  if (!profile || profile.id !== profileId) return [];

  const onboarding = readOnboardingData();
  return onboarding?.role === 'person' && onboarding.slug === profile.slug
    ? onboarding.claims
    : [];
}

const supportedClaimSkills = [
  'Business Operations (Excel)',
  'JavaScript Bug Fix',
];

function isExtractedClaim(value: unknown): value is ExtractedClaim {
  if (typeof value !== 'object' || value === null) return false;
  const claim = value as Record<string, unknown>;

  return (
    typeof claim.id === 'string' &&
    (claim.category === 'education' ||
      claim.category === 'work' ||
      claim.category === 'skill' ||
      claim.category === 'character') &&
    typeof claim.title === 'string' &&
    claim.title.length > 0 &&
    claim.title.length <= 120 &&
    typeof claim.description === 'string' &&
    claim.description.length > 0 &&
    claim.description.length <= 500 &&
    (claim.skillName === null ||
      (typeof claim.skillName === 'string' &&
        supportedClaimSkills.includes(claim.skillName))) &&
    (claim.category === 'skill' || claim.skillName === null) &&
    claim.status === 'CLAIMED'
  );
}

function isExtractClaimsResponse(
  value: unknown,
): value is { claims: ExtractedClaim[] } {
  if (typeof value !== 'object' || value === null) return false;
  const response = value as Record<string, unknown>;
  return (
    Array.isArray(response.claims) &&
    response.claims.length <= 20 &&
    response.claims.every(isExtractedClaim)
  );
}

export async function extractClaims(cvText: string): Promise<ExtractedClaim[]> {
  const normalizedText = cvText.trim();
  if (!normalizedText) {
    throw new Error('Add fictional CV text before extracting claims.');
  }
  if (normalizedText.length > 20000) {
    throw new Error('CV text must be 20,000 characters or fewer.');
  }

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase.functions.invoke('extract-claims', {
        body: { cvText: normalizedText },
      });

      if (error) {
        console.warn('Claims extraction failed; using the local fallback:', error);
        return extractClaimsFallback(normalizedText);
      }

      if (isExtractClaimsResponse(data)) return data.claims;

      console.warn('Invalid claims response; using the local fallback.');
    } catch (error) {
      console.warn('Claims extraction request failed; using the local fallback:', error);
    }
  }

  return extractClaimsFallback(normalizedText);
}

export async function getProfileBySlug(slug: string): Promise<Profile | null> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const currentPerson = getCurrentPersonProfile();
  if (currentPerson?.slug === slug) return currentPerson;

  const profile = profiles.find(p => p.slug === slug);
  return profile || null;
}

export async function getWalletItems(profileId: string): Promise<WalletItem[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  return walletItems.filter(item => item.profile_id === profileId);
}

export async function getSkillVerifications(profileId: string): Promise<SkillVerification[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  // Only return VERIFIED and NEEDS_REVIEW cards (never FLAGGED or failed attempts)
  const savedVerifications = readStoredSkillVerifications().filter(
    verification => verification.profile_id === profileId
  );

  return [...skillVerifications, ...savedVerifications].filter(
    v => v.profile_id === profileId && 
    (v.status === 'VERIFIED' || v.status === 'NEEDS_REVIEW')
  );
}

export function saveSkillVerification(verification: SkillVerification): void {
  const currentPerson = getCurrentPersonProfile();
  if (!currentPerson || verification.profile_id !== currentPerson.id) {
    throw new Error('A signed-up demo profile is required to save this skill card.');
  }

  const savedVerifications = readStoredSkillVerifications();
  window.localStorage.setItem(
    skillVerificationStorageKey,
    JSON.stringify([...savedVerifications, verification])
  );
}

export async function getJobs(): Promise<Job[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  return jobs;
}

export async function checkJobMatch(profileId: string, jobId: string) {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const job = jobs.find(candidate => candidate.id === jobId);
  if (!job) return null;

  const verifiedSkills = (await getSkillVerifications(profileId))
    .filter(verification => verification.status === 'VERIFIED')
    .map(verification => verification.skill_name);
  const matchedSkills = job.required_skills_json.filter(skill =>
    verifiedSkills.includes(skill)
  );
  const missingSkills = job.required_skills_json.filter(skill =>
    !verifiedSkills.includes(skill)
  );

  return {
    job,
    matchedCount: matchedSkills.length,
    totalRequired: job.required_skills_json.length,
    matchedSkills,
    missingSkills,
    canApply: missingSkills.length === 0,
  };
}

export async function getJobById(jobId: string): Promise<Job | null> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const onboarding = readOnboardingData();
  if (
    onboarding?.role === 'employer' &&
    onboarding.job?.id === jobId
  ) {
    return onboarding.job;
  }

  const job = jobs.find(j => j.id === jobId);
  return job || null;
}

export async function getEmployerCandidates(
  jobId: string,
): Promise<EmployerCandidateSnapshot[]> {
  const candidates = new Map<string, EmployerCandidateSnapshot>()

  const seededCandidates = await Promise.all(
    profiles.map(async profile => {
      const [verifications, items] = await Promise.all([
        getSkillVerifications(profile.id),
        getWalletItems(profile.id),
      ])
      return { profile, verifications, items }
    }),
  )

  for (const candidate of seededCandidates) {
    if (!candidate.verifications.some(item => item.status === 'VERIFIED')) {
      continue
    }

    candidates.set(candidate.profile.id, {
      profile: candidate.profile,
      verifications: candidate.verifications,
      walletItems: candidate.items,
      application: null,
    })
  }

  const applications = await getApplications(jobId)
  for (const application of applications) {
    const { profile, verifications, wallet_items } =
      application.snapshot_json
    if (!verifications.some(item => item.status === 'VERIFIED')) continue

    const existing = candidates.get(profile.id)
    if (existing) {
      existing.application = application
      continue
    }

    candidates.set(profile.id, {
      profile,
      verifications: verifications.filter(
        item => item.status === 'VERIFIED' || item.status === 'NEEDS_REVIEW',
      ),
      walletItems: wallet_items,
      application,
    })
  }

  return [...candidates.values()]
}

// In-memory applications store for demo
export async function saveApplication(jobId: string, profileId: string): Promise<Application> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 150));
  
  // Get profile data
  const currentPerson = getCurrentPersonProfile();
  const profile = currentPerson?.id === profileId
    ? currentPerson
    : profiles.find(p => p.id === profileId);
  if (!profile) {
    throw new Error('Profile not found');
  }
  
  const verifications = (await getSkillVerifications(profileId)).filter(
    v => v.profile_id === profileId && v.status === 'VERIFIED'
  );
  if (verifications.length === 0) {
    throw new Error('Verify at least one skill before applying with Vouch.');
  }
  
  const application: Application = {
    id: `app-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    job_id: jobId,
    profile_id: profileId,
    snapshot_json: {
      profile,
      verifications,
      wallet_items: [],
    },
    applied_at: new Date().toISOString(),
  };
  
  localApplications.push(application);
  
  return application;
}

export async function getApplications(jobId: string): Promise<Application[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  return localApplications.filter(app => app.job_id === jobId);
}

export function resetDemoApplications(): void {
  localApplications.length = 0;
}

/**
 * Generate lab template for skill verification
 * Calls Supabase Edge Function if configured, otherwise uses fallback
 */
export async function generateLab(skill: string): Promise<LabTemplate> {
  // Try Edge Function if Supabase is configured
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase.functions.invoke('generate-lab', {
        body: { skill },
      });

      if (error) {
        console.warn('Edge Function error, using fallback:', error);
        return generateLabFallback(skill);
      }

      if (data && data.skillName && data.taskTitle) {
        return data as LabTemplate;
      }

      console.warn('Invalid Edge Function response, using fallback');
      return generateLabFallback(skill);
    } catch (err) {
      console.warn('Edge Function call failed, using fallback:', err);
      return generateLabFallback(skill);
    }
  }

  // Use fallback if Supabase not configured
  return generateLabFallback(skill);
}

/**
 * Inspect submission and generate defense questions
 * Calls Supabase Edge Function if configured, otherwise uses fallback
 */
export async function inspectAndInterrogate(
  brokenArtifact: string,
  submission: string,
  skillName?: string
): Promise<InspectResult> {
  // Try Edge Function if Supabase is configured
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase.functions.invoke('inspect-interrogate', {
        body: { brokenArtifact, submission, skillName },
      });

      if (error) {
        console.warn('Edge Function error, using fallback:', error);
        return inspectInterrogateFallback(brokenArtifact, submission);
      }

      if (data && typeof data.initialScore === 'number' && Array.isArray(data.questions) && data.questions.length === 2) {
        return data as InspectResult;
      }

      console.warn('Invalid Edge Function response, using fallback');
      return inspectInterrogateFallback(brokenArtifact, submission);
    } catch (err) {
      console.warn('Edge Function call failed, using fallback:', err);
      return inspectInterrogateFallback(brokenArtifact, submission);
    }
  }

  // Use fallback if Supabase not configured
  return inspectInterrogateFallback(brokenArtifact, submission);
}

/**
 * Generate final verdict based on submission, defense answers, and telemetry
 * Calls Supabase Edge Function if configured, otherwise uses fallback
 */
export async function finalVerdict(
  submission: string,
  answers: DefenseQA[],
  telemetry: Telemetry,
  skillName?: string
): Promise<FinalVerdict> {
  // Try Edge Function if Supabase is configured
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase.functions.invoke('final-verdict', {
        body: { submission, answers, telemetry, skillName },
      });

      if (error) {
        console.warn('Edge Function error, using fallback:', error);
        return finalVerdictFallback(submission, answers, telemetry);
      }

      if (
        data &&
        (data.status === 'VERIFIED' || data.status === 'NEEDS_REVIEW' || data.status === 'FLAGGED') &&
        typeof data.confidence === 'number' &&
        typeof data.badgeSummary === 'string' &&
        typeof data.transcriptSummary === 'string'
      ) {
        return data as FinalVerdict;
      }

      console.warn('Invalid Edge Function response, using fallback');
      return finalVerdictFallback(submission, answers, telemetry);
    } catch (err) {
      console.warn('Edge Function call failed, using fallback:', err);
      return finalVerdictFallback(submission, answers, telemetry);
    }
  }

  // Use fallback if Supabase not configured
  return finalVerdictFallback(submission, answers, telemetry);
}
