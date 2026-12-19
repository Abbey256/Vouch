import { useState, useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, AlertCircle, Briefcase, MapPin } from 'lucide-react';
import { getCurrentPersonProfile, getJobs, checkJobMatch, saveApplication } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { VouchSpinner } from '@/components/VouchSpinner';
import { Badge } from '@/components/ui/badge';
import type { Job } from '@/lib/types';

interface JobMatchData {
  job: Job;
  matchedCount: number;
  totalRequired: number;
  matchedSkills: string[];
  missingSkills: string[];
  canApply: boolean;
}

export default function Jobs() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [jobMatches, setJobMatches] = useState<Map<string, JobMatchData>>(new Map());
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [applying, setApplying] = useState<string | null>(null);
  const [appliedJobs, setAppliedJobs] = useState<Set<string>>(new Set());
  const currentProfile = getCurrentPersonProfile();

  useEffect(() => {
    const profile = currentProfile;
    if (!profile) return;
    const profileId = profile.id;

    async function loadJobsAndMatches() {
      try {
        const jobsList = await getJobs();
        setJobs(jobsList);

        // Calculate match for each job
        const matches = new Map<string, JobMatchData>();
        for (const job of jobsList) {
          const match = await checkJobMatch(profileId, job.id);
          if (match) {
            matches.set(job.id, match);
          }
        }
        setJobMatches(matches);
      } catch (error) {
        console.error('Failed to load jobs:', error);
        setLoadError('Unable to load jobs or saved skill data. Reset the demo and try again.');
      } finally {
        setLoading(false);
      }
    }

    loadJobsAndMatches();
  }, [currentProfile?.id]);

  if (!currentProfile) {
    return <Navigate replace to="/start/person" />;
  }
  const activeProfile = currentProfile;

  async function handleApply(jobId: string) {
    setApplying(jobId);
    try {
      await saveApplication(jobId, activeProfile.id);
      setAppliedJobs(prev => new Set(prev).add(jobId));
      
      // Show success feedback (simple timeout)
      setTimeout(() => {
        setApplying(null);
      }, 1000);
    } catch (error) {
      console.error('Application failed:', error);
      setApplying(null);
    }
  }

  function handleVerifySkill(skill: string) {
    navigate(`/verify?skill=${encodeURIComponent(skill)}`);
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F5F7] flex items-center justify-center">
        <div className="text-[#6E6E73]">Loading jobs...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F7]">
      {/* Header */}
      <div className="border-b border-[rgba(0,0,0,0.08)] bg-white">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-6">
          <h1 className="text-[28px] font-semibold text-[#1D1D1F] tracking-[-0.02em]">
            Jobs in Kwara
          </h1>
          <p className="text-[14px] text-[#6E6E73] mt-1">
            Viewing as {activeProfile.full_name}
          </p>
        </div>
      </div>

      {/* Job List */}
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-8">
        {loadError && (
          <p className="mb-6 text-sm text-[#B42318]" role="alert">
            {loadError}
          </p>
        )}
        <div className="space-y-4">
          {jobs.map((job, index) => {
            const match = jobMatches.get(job.id);
            const hasApplied = appliedJobs.has(job.id);
            const isApplying = applying === job.id;

            if (!match) return null;

            return (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-[18px] p-6 shadow-[0_1px_2px_rgba(0,0,0,.04),0_10px_30px_rgba(0,0,0,.08)]"
              >
                {/* Job Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-[12px] bg-[#F5F5F7] flex items-center justify-center">
                    <Briefcase className="w-6 h-6 text-[#6E6E73]" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-[20px] font-semibold text-[#1D1D1F] tracking-[-0.02em]">
                      {job.title}
                    </h2>
                    <div className="flex items-center gap-2 mt-1 text-[14px] text-[#6E6E73]">
                      <span className="font-medium">{job.company_name}</span>
                      <span className="text-[#6E6E73]">·</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
                        {job.location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Job Summary */}
                <p className="text-[14px] text-[#1D1D1F] mb-4 leading-relaxed">
                  {job.summary}
                </p>

                {/* Skill Match Section */}
                <div className="border-t border-[rgba(0,0,0,0.08)] pt-4 mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[14px] font-medium text-[#1D1D1F]">
                      Required Skills
                    </span>
                    <Badge
                      className={`rounded-full px-3 py-1 text-[12px] font-medium ${
                        match.canApply
                          ? 'bg-[#E7F3EF] text-[#0F7B5F] border-[#0F7B5F]/20'
                          : 'bg-[#FEF3C7] text-[#B45309] border-[#B45309]/20'
                      }`}
                    >
                      {match.matchedCount} of {match.totalRequired} verified
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    {/* Matched Skills */}
                    {match.matchedSkills.map(skill => (
                      <div
                        key={skill}
                        className="flex items-center justify-between p-3 rounded-[12px] bg-[#E7F3EF]"
                      >
                        <span className="text-[14px] text-[#1D1D1F] font-medium">
                          {skill}
                        </span>
                        <div className="flex items-center gap-1.5 text-[#0F7B5F]">
                          <Check className="w-4 h-4" strokeWidth={2} />
                          <span className="text-[12px] font-medium">Verified</span>
                        </div>
                      </div>
                    ))}

                    {/* Missing Skills */}
                    {match.missingSkills.map(skill => (
                      <div
                        key={skill}
                        className="flex items-center justify-between p-3 rounded-[12px] bg-[#FEF3C7]"
                      >
                        <span className="text-[14px] text-[#1D1D1F] font-medium">
                          {skill}
                        </span>
                        <Button
                          variant="default"
                          size="sm"
                          onClick={() => handleVerifySkill(skill)}
                          className="h-8 px-4 text-[12px] bg-[#B45309] hover:bg-[#92400E]"
                        >
                          <AlertCircle className="w-3.5 h-3.5" strokeWidth={2} />
                          Verify now
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <div className="pt-2">
                  {hasApplied ? (
                    <div className="flex items-center justify-center gap-2 py-3 text-[#0F7B5F]">
                      <Check className="w-5 h-5" strokeWidth={2} />
                      <span className="text-[14px] font-medium">Applied with verified proof</span>
                    </div>
                  ) : (
                    <Button
                      variant="default"
                      size="lg"
                      className="w-full flex items-center justify-center gap-2"
                      onClick={() => handleApply(job.id)}
                      disabled={!match.canApply || isApplying}
                    >
                      {isApplying ? (
                        <>
                          <VouchSpinner size={20} />
                          <span>Applying...</span>
                        </>
                      ) : (
                        'I want this'
                      )}
                    </Button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
