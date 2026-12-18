import { motion } from 'framer-motion';
import { Check, AlertTriangle, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { IntegrityBadge } from './IntegrityBadge';
import type { SkillVerification } from '@/lib/types';

interface SkillCardProps {
  verification: SkillVerification;
  onClick?: () => void;
  style?: React.CSSProperties;
}

// Card color palette - one per skill
const cardColors = {
  green: { base: '#0F7B5F', highlight: '#14997A' },
  ink: { base: '#1D1D1F', highlight: '#2C2C2E' },
  ocean: { base: '#0B4F6C', highlight: '#0F6286' },
  clay: { base: '#8A4B2A', highlight: '#A5583A' },
  plum: { base: '#4B2E5A', highlight: '#5D3A6E' },
  grey: { base: '#6E6E73', highlight: '#8A8A8F' }
};

function getCardColor(skillName: string, status: string) {
  if (status === 'FLAGGED' || status === 'NEEDS_REVIEW') {
    return cardColors.grey;
  }
  
  // Hash skill name to consistently assign colors
  const hash = skillName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const colorKeys = ['green', 'ink', 'ocean', 'clay', 'plum'] as const;
  return cardColors[colorKeys[hash % colorKeys.length]];
}

export function SkillCard({ verification, onClick, style }: SkillCardProps) {
  const color = getCardColor(verification.skill_name, verification.status);
  const verifiedDate = new Date(verification.verified_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const answeredCount = verification.defense_qa_json?.filter(qa => qa.answer).length || 0;
  const totalQuestions = verification.defense_qa_json?.length || 0;

  return (
    <motion.div
      layout
      onClick={onClick}
      style={style}
      className="relative cursor-pointer"
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <div
        className="rounded-[22px] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_10px_30px_rgba(0,0,0,0.08)] overflow-hidden"
        style={{
          aspectRatio: '1.586',
          background: `linear-gradient(135deg, ${color.highlight} 0%, ${color.base} 100%)`,
        }}
      >
        <div className="relative h-full p-6 flex flex-col text-white">
          {/* Top row: Skill name + Status pill */}
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-[20px] font-semibold leading-tight tracking-[-0.02em]">
              {verification.skill_name}
            </h3>
            <Badge 
              className={`
                rounded-full px-3 py-1 text-xs font-medium flex items-center gap-1.5 shrink-0
                ${verification.status === 'VERIFIED' 
                  ? 'bg-white/20 text-white border-white/30' 
                  : verification.status === 'FLAGGED'
                  ? 'bg-[#B42318]/20 text-white border-[#B42318]/30'
                  : 'bg-[#B45309]/20 text-white border-[#B45309]/30'
                }
              `}
            >
              {verification.status === 'VERIFIED' && <Check className="w-3 h-3" strokeWidth={2.5} />}
              {verification.status === 'FLAGGED' && <AlertTriangle className="w-3 h-3" strokeWidth={2.5} />}
              {verification.status === 'NEEDS_REVIEW' && <AlertCircle className="w-3 h-3" strokeWidth={2.5} />}
              {verification.status === 'VERIFIED' ? 'Verified' : verification.status === 'FLAGGED' ? 'Flagged' : 'Needs Review'}
            </Badge>
          </div>

          {/* Middle: Score */}
          <div className="flex-1 flex items-center justify-center">
            <div className="text-[40px] font-semibold tracking-[-0.02em]">
              {verification.score}%
            </div>
          </div>

          {/* Bottom row: Date, integrity, VOUCH wordmark */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-4 text-xs text-white/80">
              <span>{verifiedDate}</span>
            </div>
            
            <div className="flex items-center justify-between gap-4">
              <IntegrityBadge 
                telemetry={verification.telemetry_json}
                answeredCount={answeredCount}
                totalQuestions={totalQuestions}
                compact
              />
              <span className="text-[10px] font-semibold tracking-wider opacity-50">
                VOUCH
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
