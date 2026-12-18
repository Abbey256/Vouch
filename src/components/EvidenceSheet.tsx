import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { IntegrityBadge } from './IntegrityBadge';
import { Check, AlertTriangle, AlertCircle, FileText, MessageSquare, Shield } from 'lucide-react';
import type { SkillVerification } from '@/lib/types';

interface EvidenceSheetProps {
  verification: SkillVerification | null;
  open: boolean;
  onClose: () => void;
}

export function EvidenceSheet({ verification, open, onClose }: EvidenceSheetProps) {
  if (!verification) return null;

  const answeredCount = verification.defense_qa_json?.filter(qa => qa.answer).length || 0;
  const totalQuestions = verification.defense_qa_json?.length || 0;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent 
        className="max-w-3xl max-h-[85vh] overflow-y-auto"
        style={{
          background: 'rgba(255,255,255,0.65)',
          backdropFilter: 'blur(20px) saturate(180%)',
          border: '1px solid rgba(255,255,255,0.5)',
        }}
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-[20px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
            {verification.status === 'VERIFIED' && (
              <div className="w-8 h-8 rounded-full bg-[#0F7B5F] flex items-center justify-center">
                <Check className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
            )}
            {verification.status === 'FLAGGED' && (
              <div className="w-8 h-8 rounded-full bg-[#B42318] flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
            )}
            {verification.status === 'NEEDS_REVIEW' && (
              <div className="w-8 h-8 rounded-full bg-[#B45309] flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
            )}
            {verification.skill_name}
          </DialogTitle>
          <DialogDescription className="text-[#6E6E73]">
            Verification evidence and integrity report
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Score & Status */}
          <div className="flex items-center justify-between p-4 bg-white/50 rounded-[12px] border border-black/[0.08]">
            <div>
              <div className="text-sm text-[#6E6E73] mb-1">Score</div>
              <div className="text-[28px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                {verification.score}%
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-[#6E6E73] mb-1">Status</div>
              <div className={`text-base font-medium ${
                verification.status === 'VERIFIED' ? 'text-[#0F7B5F]' :
                verification.status === 'FLAGGED' ? 'text-[#B42318]' :
                'text-[#B45309]'
              }`}>
                {verification.status === 'VERIFIED' ? 'Verified' :
                 verification.status === 'FLAGGED' ? 'Flagged' :
                 'Needs Review'}
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-[#6E6E73] mb-1">Date</div>
              <div className="text-base font-medium text-[#1D1D1F]">
                {new Date(verification.verified_at).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </div>
            </div>
          </div>

          {/* Integrity Report */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[16px] font-semibold text-[#1D1D1F]">
              <Shield className="w-5 h-5" strokeWidth={1.5} />
              <h3>Integrity Report</h3>
            </div>
            <div className="p-4 bg-white/50 rounded-[12px] border border-black/[0.08]">
              <IntegrityBadge
                telemetry={verification.telemetry_json}
                answeredCount={answeredCount}
                totalQuestions={totalQuestions}
              />
              {verification.telemetry_json.stageDemoMode && (
                <div className="mt-3 pt-3 border-t border-black/[0.08]">
                  <p className="text-xs text-[#B45309]">
                    ⚠️ Stage Demo Mode: Some integrity checks were relaxed for demonstration
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Task Prompt */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[16px] font-semibold text-[#1D1D1F]">
              <FileText className="w-5 h-5" strokeWidth={1.5} />
              <h3>Task Prompt</h3>
            </div>
            <div className="p-4 bg-white/50 rounded-[12px] border border-black/[0.08]">
              <pre className="text-sm text-[#1D1D1F] whitespace-pre-wrap font-mono">
                {verification.lab_prompt}
              </pre>
            </div>
          </div>

          {/* User Submission */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[16px] font-semibold text-[#1D1D1F]">
              <FileText className="w-5 h-5" strokeWidth={1.5} />
              <h3>Candidate Submission</h3>
            </div>
            <div className="p-4 bg-white/50 rounded-[12px] border border-black/[0.08]">
              <pre className="text-sm text-[#1D1D1F] whitespace-pre-wrap font-mono">
                {verification.user_submission}
              </pre>
            </div>
          </div>

          {/* Defense Q&A */}
          {verification.defense_qa_json && verification.defense_qa_json.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[16px] font-semibold text-[#1D1D1F]">
                <MessageSquare className="w-5 h-5" strokeWidth={1.5} />
                <h3>Defense Questions</h3>
              </div>
              <div className="space-y-4">
                {verification.defense_qa_json.map((qa, index) => (
                  <div 
                    key={qa.id} 
                    className="p-4 bg-white/50 rounded-[12px] border border-black/[0.08] space-y-3"
                  >
                    <div>
                      <div className="text-xs font-medium text-[#6E6E73] mb-1">
                        Question {index + 1}
                      </div>
                      <p className="text-sm text-[#1D1D1F] font-medium">
                        {qa.question}
                      </p>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-[#6E6E73] mb-1">
                        Answer
                      </div>
                      <p className="text-sm text-[#1D1D1F]">
                        {qa.answer || <span className="text-[#B45309] italic">No answer provided</span>}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
