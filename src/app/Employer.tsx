import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Check, User, ExternalLink } from 'lucide-react';
import { getJobById, getApplications } from '@/lib/api';
import { IntegrityBadge } from '@/components/IntegrityBadge';
import { Badge } from '@/components/ui/badge';
import type { Job, Application, SkillVerification } from '@/lib/types';
import { readOnboardingData, type OnboardingData } from '@/lib/onboarding';

interface CandidateWithMatch {
  application: Application;
  verifiedSkillsCount: number;
  matchedSkillsCount: number;
  integritySummary: string;
  hasFlags: boolean;
}

export default function Employer() {
  const { jobId } = useParams<{ jobId: string }>();
  const [job, setJob] = useState<Job | null>(null);
  const [candidates, setCandidates] = useState<CandidateWithMatch[]>([]);
  const [loading, setLoading] = useState(true);
  const [onboardingData, setOnboardingData] = useState<OnboardingData | null>(null);

  useEffect(() => {
    setOnboardingData(readOnboardingData());
  }, []);

  useEffect(() => {
    async function loadJobAndCandidates() {
      if (!jobId) return;

      try {
        const jobData = await getJobById(jobId);
        if (!jobData) {
          setLoading(false);
          return;
        }

        setJob(jobData);

        const applications = await getApplications(jobId);
        
        // Process each application to calculate match and integrity
        const processedCandidates: CandidateWithMatch[] = applications.map(app => {
          const verifications = app.snapshot_json.verifications;
          const verifiedSkills = verifications.map(v => v.skill_name);
          
          // Count how many required skills this candidate has verified
          const matchedSkills = jobData.required_skills_json.filter(skill =>
            verifiedSkills.includes(skill)
          );

          // Calculate integrity summary
          const { summary, hasFlags } = calculateIntegritySummary(verifications);

          return {
            application: app,
            verifiedSkillsCount: verifications.length,
            matchedSkillsCount: matchedSkills.length,
            integritySummary: summary,
            hasFlags,
          };
        });

        // Sort by matched skills (descending), then by total verified skills
        processedCandidates.sort((a, b) => {
          if (b.matchedSkillsCount !== a.matchedSkillsCount) {
            return b.matchedSkillsCount - a.matchedSkillsCount;
          }
          return b.verifiedSkillsCount - a.verifiedSkillsCount;
        });

        setCandidates(processedCandidates);
      } catch (error) {
        console.error('Failed to load job and candidates:', error);
      } finally {
        setLoading(false);
      }
    }

    loadJobAndCandidates();
  }, [jobId]);

  function calculateIntegritySummary(verifications: SkillVerification[]): { summary: string; hasFlags: boolean } {
    if (verifications.length === 0) {
      return { summary: 'No verifications', hasFlags: false };
    }

    let totalFlags = 0;
    let totalVerifications = verifications.length;

    verifications.forEach(v => {
      const telemetry = v.telemetry_json;
      if (telemetry.tabExits > 0) totalFlags++;
      if (telemetry.fullscreenExits > 0) totalFlags++;
      if (telemetry.extendedScreen) totalFlags++;
      if (telemetry.pasteAttempts > 0) totalFlags++;
      if (telemetry.faceIssues && telemetry.faceIssues > 0) totalFlags++;
      if (telemetry.phoneHits && telemetry.phoneHits > 0) totalFlags++;
    });

    if (totalFlags === 0) {
      return {
        summary: `0 flags across ${totalVerifications} ${totalVerifications === 1 ? 'verification' : 'verifications'}`,
        hasFlags: false,
      };
    }

    return {
      summary: `${totalFlags} ${totalFlags === 1 ? 'flag' : 'flags'} across ${totalVerifications} ${totalVerifications === 1 ? 'verification' : 'verifications'}`,
      hasFlags: true,
    };
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F5F7] flex items-center justify-center">
        <div className="text-[#6E6E73]">Loading...</div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-[#F5F5F7] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-[28px] font-semibold text-[#1D1D1F] tracking-[-0.02em] mb-2">
            Job not found
          </h1>
          <p className="text-[14px] text-[#6E6E73]">
            The job you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F7]">
      {/* Header with Job Details */}
      <div className="border-b border-[rgba(0,0,0,0.08)] bg-white">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-start gap-4 mb-4">
            <div className="flex-shrink-0 w-16 h-16 rounded-[12px] bg-[#F5F5F7] flex items-center justify-center">
              <Briefcase className="w-8 h-8 text-[#6E6E73]" strokeWidth={1.5} />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-[28px] font-semibold text-[#1D1D1F] tracking-[-0.02em]">
                {job.title}
              </h1>
              <div className="mt-1 flex flex-col gap-1 text-[14px] text-[#6E6E73] sm:flex-row sm:items-center sm:gap-2">
                <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="break-words font-medium">
                    {onboardingData?.role === 'employer'
                      ? onboardingData.companyName
                      : job.company_name}
                  </span>
                  {onboardingData?.role === 'employer' && (
                    <Badge className="shrink-0 whitespace-nowrap rounded-full border-[#0F7B5F]/20 bg-[#E7F3EF] px-2 py-0.5 text-[12px] font-medium text-[#0F7B5F]">
                      Verified company (simulated)
                    </Badge>
                  )}
                </div>
                <span className="flex shrink-0 items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
                  {job.location}
                </span>
              </div>
            </div>
          </div>

          <p className="text-[14px] text-[#1D1D1F] mb-4 leading-relaxed">
            {job.summary}
          </p>

          <div>
            <h2 className="text-[14px] font-medium text-[#1D1D1F] mb-2">
              Required Skills:
            </h2>
            <div className="flex flex-wrap gap-2">
              {job.required_skills_json.map(skill => (
                <Badge
                  key={skill}
                  className="rounded-full px-3 py-1 text-[12px] font-medium bg-[#F5F5F7] text-[#1D1D1F] border-[rgba(0,0,0,0.08)]"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Candidates Section */}
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-8">
        <div className="mb-6">
          <h2 className="text-[20px] font-semibold text-[#1D1D1F] tracking-[-0.02em]">
            {candidates.length === 0 
              ? 'No applications yet' 
              : `${candidates.length} ${candidates.length === 1 ? 'verified candidate' : 'verified candidates'}`
            }
          </h2>
          {candidates.length > 0 && (
            <p className="text-[14px] text-[#6E6E73] mt-1">
              Ranked by verified skill match
            </p>
          )}
        </div>

        {candidates.length === 0 ? (
          <div className="bg-white rounded-[18px] p-12 shadow-[0_1px_2px_rgba(0,0,0,.04),0_10px_30px_rgba(0,0,0,.08)] text-center">
            <User className="w-12 h-12 text-[#6E6E73] mx-auto mb-4" strokeWidth={1.5} />
            <h3 className="text-[20px] font-semibold text-[#1D1D1F] tracking-[-0.02em] mb-2">
              No applications yet
            </h3>
            <p className="text-[14px] text-[#6E6E73] max-w-md mx-auto">
              When candidates apply with verified proof, they'll appear here ranked by skill match.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {candidates.map((candidate, index) => {
              const profile = candidate.application.snapshot_json.profile;
              const verifications = candidate.application.snapshot_json.verifications;
              const appliedDate = new Date(candidate.application.applied_at).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              });

              return (
                <motion.div
                  key={candidate.application.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-[18px] p-6 shadow-[0_1px_2px_rgba(0,0,0,.04),0_10px_30px_rgba(0,0,0,.08)]"
                >
                  {/* Candidate Header */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-14 h-14 rounded-full bg-[#0F7B5F] flex items-center justify-center">
                        <span className="text-white text-[16px] font-semibold">
                          {profile.avatar_initials}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-[20px] font-semibold text-[#1D1D1F] tracking-[-0.02em]">
                            {profile.full_name}
                          </h3>
                          <Link
                            to={`/u/${profile.slug}`}
                            className="text-[#0F7B5F] hover:text-[#0B5F49] transition-colors"
                          >
                            <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
                          </Link>
                        </div>
                        <p className="text-[14px] text-[#6E6E73]">{profile.headline}</p>
                        <p className="text-[12px] text-[#6E6E73] flex items-center gap-1 mt-1">
                          <MapPin className="w-3 h-3" strokeWidth={1.5} />
                          {profile.location}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <Badge
                        className={`rounded-full px-3 py-1 text-[12px] font-medium mb-2 ${
                          candidate.matchedSkillsCount === job.required_skills_json.length
                            ? 'bg-[#E7F3EF] text-[#0F7B5F] border-[#0F7B5F]/20'
                            : 'bg-[#FEF3C7] text-[#B45309] border-[#B45309]/20'
                        }`}
                      >
                        {candidate.matchedSkillsCount}/{job.required_skills_json.length} required skills
                      </Badge>
                      <p className="text-[12px] text-[#6E6E73]">Applied {appliedDate}</p>
                    </div>
                  </div>

                  {/* Verified Skills */}
                  <div className="mb-4">
                    <h4 className="text-[14px] font-medium text-[#1D1D1F] mb-3">
                      Verified Skills ({verifications.length})
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {verifications.map(verification => {
                        const isRequired = job.required_skills_json.includes(verification.skill_name);
                        const answeredCount = verification.defense_qa_json?.filter(qa => qa.answer).length || 0;
                        const totalQuestions = verification.defense_qa_json?.length || 0;

                        return (
                          <div
                            key={verification.id}
                            className={`p-4 rounded-[12px] border ${
                              isRequired
                                ? 'bg-[#E7F3EF] border-[#0F7B5F]/20'
                                : 'bg-[#F5F5F7] border-[rgba(0,0,0,0.08)]'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-[14px] font-medium text-[#1D1D1F]">
                                    {verification.skill_name}
                                  </span>
                                  {isRequired && (
                                    <Check className="w-4 h-4 text-[#0F7B5F]" strokeWidth={2} />
                                  )}
                                </div>
                                <span className="text-[20px] font-semibold text-[#1D1D1F]">
                                  {verification.score}%
                                </span>
                              </div>
                              <Badge
                                className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                                  verification.status === 'VERIFIED'
                                    ? 'bg-[#0F7B5F]/10 text-[#0F7B5F] border-[#0F7B5F]/20'
                                    : 'bg-[#B45309]/10 text-[#B45309] border-[#B45309]/20'
                                }`}
                              >
                                {verification.status === 'VERIFIED' ? 'Verified' : 'Needs Review'}
                              </Badge>
                            </div>
                            <div className="mt-2">
                              <IntegrityBadge
                                telemetry={verification.telemetry_json}
                                answeredCount={answeredCount}
                                totalQuestions={totalQuestions}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Integrity Summary */}
                  <div className="border-t border-[rgba(0,0,0,0.08)] pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[14px] font-medium text-[#1D1D1F]">
                        Integrity Summary
                      </span>
                      <span
                        className={`text-[14px] font-medium ${
                          candidate.hasFlags ? 'text-[#B45309]' : 'text-[#0F7B5F]'
                        }`}
                      >
                        {candidate.integritySummary}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
