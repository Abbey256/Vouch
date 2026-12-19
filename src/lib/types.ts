// Core types for Vouch MVP

export interface Profile {
  id: string;
  slug: string;
  full_name: string;
  headline: string;
  location: string;
  bio: string;
  avatar_initials: string;
}

export type WalletItemKind = 'project' | 'impact' | 'endorsement' | 'education';

export interface WalletItem {
  id: string;
  profile_id: string;
  kind: WalletItemKind;
  title: string;
  organization: string;
  summary: string;
  proof_url: string | null;
  created_at: string;
}

export type VerificationStatus = 'VERIFIED' | 'FLAGGED' | 'NEEDS_REVIEW';

export type ClaimCategory = 'education' | 'work' | 'skill' | 'character';
export type ClaimStatus = 'CLAIMED' | 'VERIFIED' | 'NEEDS_REVIEW';

export interface ExtractedClaim {
  id: string;
  category: ClaimCategory;
  title: string;
  description: string;
  skillName: string | null;
  status: ClaimStatus;
}

export type ShareableItemCategory =
  | ClaimCategory
  | 'project'
  | 'impact'
  | 'endorsement';

export interface ShareableWalletItem {
  id: string;
  category: ShareableItemCategory;
  title: string;
  summary: string;
  status: ClaimStatus;
  organization?: string;
  score?: number;
  verifiedAt?: string;
}

export interface Telemetry {
  tabExits: number;
  blurs: number;
  fullscreenExits: number;
  pasteAttempts: number;
  extendedScreen: boolean;
  stageDemoMode: boolean;
  faceIssues?: number;
  phoneHits?: number;
}

export interface DefenseQA {
  id: string;
  question: string;
  answer: string;
  mustMention?: string;
}

export interface SkillVerification {
  id: string;
  profile_id: string;
  skill_name: string;
  lab_prompt: string;
  user_submission: string;
  defense_qa_json: DefenseQA[];
  telemetry_json: Telemetry;
  score: number;
  status: VerificationStatus;
  verified_at: string;
}

export interface Job {
  id: string;
  company_name: string;
  title: string;
  location: string;
  required_skills_json: string[];
  summary: string;
  source?: 'seed' | 'web-simulated' | 'employer-created';
}

export interface Application {
  id: string;
  job_id: string;
  profile_id: string;
  snapshot_json: {
    profile: Profile;
    verifications: SkillVerification[];
    wallet_items: WalletItem[];
  };
  applied_at: string;
}

export interface EmployerCandidateSnapshot {
  profile: Profile;
  verifications: SkillVerification[];
  walletItems: WalletItem[];
  application: Application | null;
}

// AI Examiner types (for Edge Functions)
export interface LabTemplate {
  skillName: string;
  taskTitle: string;
  scenario: string;
  brokenArtifact: string;
  rubric: string[];
  expectedConcept: string;
  timeLimit: number; // seconds
}

export interface InspectQuestion {
  id: string;
  question: string;
  mustMention: string;
}

export interface InspectResult {
  initialScore: number;
  feedback: string;
  questions: InspectQuestion[];
}

export interface FinalVerdict {
  status: VerificationStatus;
  confidence: number;
  badgeSummary: string;
  transcriptSummary: string;
}
