-- Vouch MVP Initial Schema
-- 5 tables: profiles, wallet_items, skill_verifications, jobs, applications

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  headline TEXT NOT NULL,
  location TEXT NOT NULL,
  bio TEXT NOT NULL,
  avatar_initials TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_profiles_slug ON profiles(slug);

-- Wallet items table
CREATE TYPE wallet_item_kind AS ENUM ('project', 'impact', 'endorsement', 'education');

CREATE TABLE wallet_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  kind wallet_item_kind NOT NULL,
  title TEXT NOT NULL,
  organization TEXT NOT NULL,
  summary TEXT NOT NULL,
  proof_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_wallet_items_profile ON wallet_items(profile_id);
CREATE INDEX idx_wallet_items_created ON wallet_items(created_at DESC);

-- Skill verifications table
CREATE TYPE verification_status AS ENUM ('VERIFIED', 'FLAGGED', 'NEEDS_REVIEW');

CREATE TABLE skill_verifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  skill_name TEXT NOT NULL,
  lab_prompt TEXT NOT NULL,
  user_submission TEXT NOT NULL,
  defense_qa_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  telemetry_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  score INTEGER NOT NULL CHECK (score >= 0 AND score <= 100),
  status verification_status NOT NULL,
  verified_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_skill_verifications_profile ON skill_verifications(profile_id);
CREATE INDEX idx_skill_verifications_status ON skill_verifications(status);
CREATE INDEX idx_skill_verifications_verified ON skill_verifications(verified_at DESC);

-- Jobs table
CREATE TABLE jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_name TEXT NOT NULL,
  title TEXT NOT NULL,
  location TEXT NOT NULL,
  required_skills_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  summary TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_jobs_location ON jobs(location);
CREATE INDEX idx_jobs_created ON jobs(created_at DESC);

-- Applications table
CREATE TABLE applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  snapshot_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  applied_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(job_id, profile_id)
);

CREATE INDEX idx_applications_job ON applications(job_id);
CREATE INDEX idx_applications_profile ON applications(profile_id);
CREATE INDEX idx_applications_applied ON applications(applied_at DESC);

-- Comments for documentation
COMMENT ON TABLE profiles IS 'User profiles with public wallet slugs';
COMMENT ON TABLE wallet_items IS 'Portfolio items: projects, impact, endorsements, education';
COMMENT ON TABLE skill_verifications IS 'Verified skill cards with integrity telemetry';
COMMENT ON TABLE jobs IS 'Job postings from employers';
COMMENT ON TABLE applications IS 'One-tap applications with verified proof snapshot';
