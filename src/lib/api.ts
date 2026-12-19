// API helper functions for Vouch MVP
// Uses seed data for demo (no Supabase calls yet)

import { profiles, walletItems, skillVerifications, jobs, checkJobMatch as seedCheckJobMatch } from './seed';
import type { Profile, WalletItem, SkillVerification, Job, Application, LabTemplate, InspectResult, FinalVerdict, DefenseQA, Telemetry } from './types';
import { supabase, isSupabaseConfigured } from './supabase';
import { generateLabFallback, inspectInterrogateFallback, finalVerdictFallback } from './fallback';

export async function getProfileBySlug(slug: string): Promise<Profile | null> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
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
  return skillVerifications.filter(
    v => v.profile_id === profileId && 
    (v.status === 'VERIFIED' || v.status === 'NEEDS_REVIEW')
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
  
  return seedCheckJobMatch(profileId, jobId);
}

export async function getJobById(jobId: string): Promise<Job | null> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const job = jobs.find(j => j.id === jobId);
  return job || null;
}

// In-memory applications store for demo
const applications: Application[] = [];

export async function saveApplication(jobId: string, profileId: string): Promise<Application> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 150));
  
  // Get profile data
  const profile = profiles.find(p => p.id === profileId);
  if (!profile) {
    throw new Error('Profile not found');
  }
  
  const verifications = skillVerifications.filter(
    v => v.profile_id === profileId && v.status === 'VERIFIED'
  );
  
  const items = walletItems.filter(item => item.profile_id === profileId);
  
  const application: Application = {
    id: `app-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    job_id: jobId,
    profile_id: profileId,
    snapshot_json: {
      profile,
      verifications,
      wallet_items: items,
    },
    applied_at: new Date().toISOString(),
  };
  
  applications.push(application);
  
  return application;
}

export async function getApplications(jobId: string): Promise<Application[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  return applications.filter(app => app.job_id === jobId);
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
