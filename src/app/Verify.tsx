import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SkillOption {
  id: string;
  name: string;
  description: string;
  taskTime: number;
  questionTime: number;
}

const skillOptions: SkillOption[] = [
  {
    id: 'business-ops-excel',
    name: 'Business Operations (Excel)',
    description: 'Analyze a sales dataset, identify trends, and create a summary report with recommendations.',
    taskTime: 180, // 3 minutes
    questionTime: 70, // 2 questions × 35s
  },
  {
    id: 'javascript-bug-fix',
    name: 'JavaScript Bug Fix',
    description: 'Debug a broken function, explain the root cause, and implement a working solution.',
    taskTime: 180,
    questionTime: 70,
  },
];

export default function Verify() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  useEffect(() => {
    const skillParam = searchParams.get('skill');
    if (skillParam) {
      const skill = skillOptions.find(s => s.id === skillParam || s.name === skillParam);
      if (skill) {
        setSelectedSkill(skill.id);
      }
    }
  }, [searchParams]);

  const handleStartVerification = () => {
    if (!selectedSkill) return;
    
    // Generate session ID (timestamp-based for demo)
    const sessionId = `${Date.now()}-${selectedSkill}`;
    navigate(`/lab/${sessionId}`);
  };

  const getTotalTime = (skill: SkillOption) => {
    const totalSeconds = skill.taskTime + skill.questionTime;
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return seconds > 0 ? `${minutes}m ${seconds}s` : `${minutes}m`;
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/65 backdrop-blur-[20px] backdrop-saturate-[180%] border-b border-[rgba(0,0,0,0.08)]">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-[#1D1D1F] hover:text-[#0F7B5F] transition-colors"
          >
            <img 
              src="/vouch-mark.png" 
              alt="Vouch" 
              className="h-8 w-8"
            />
            <span className="font-semibold text-base tracking-tight hidden sm:inline">Vouch</span>
          </button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate('/')}
          >
            Cancel
          </Button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-[1100px] mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[40px] sm:text-[56px] font-semibold text-[#1D1D1F] tracking-[-0.02em] leading-tight mb-4"
            >
              Choose a skill to verify
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-[16px] sm:text-[20px] text-[#6E6E73] max-w-[600px] mx-auto"
            >
              Complete a practical task and answer follow-up questions about your work
            </motion.p>
          </div>

          {/* Skill Selection Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 max-w-[900px] mx-auto">
            {skillOptions.map((skill, index) => (
              <motion.button
                key={skill.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                onClick={() => setSelectedSkill(skill.id)}
                className={`
                  relative bg-white rounded-[18px] p-6 sm:p-8 text-left
                  border-2 transition-all duration-200
                  hover:shadow-[0_1px_2px_rgba(0,0,0,.04),0_10px_30px_rgba(0,0,0,.08)]
                  ${
                    selectedSkill === skill.id
                      ? 'border-[#0F7B5F] shadow-[0_1px_2px_rgba(0,0,0,.04),0_10px_30px_rgba(0,0,0,.08)]'
                      : 'border-[rgba(0,0,0,0.08)] hover:border-[#0F7B5F]/30'
                  }
                `}
              >
                {/* Selected Indicator */}
                {selectedSkill === skill.id && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-6 right-6"
                  >
                    <CheckCircle2 className="w-6 h-6 text-[#0F7B5F]" strokeWidth={2} />
                  </motion.div>
                )}

                {/* Skill Name */}
                <h3 className="text-[20px] font-semibold text-[#1D1D1F] tracking-[-0.02em] mb-3 pr-8">
                  {skill.name}
                </h3>

                {/* Description */}
                <p className="text-[14px] text-[#6E6E73] leading-relaxed mb-4">
                  {skill.description}
                </p>

                {/* Time Estimate */}
                <div className="flex items-center gap-2 text-[14px] text-[#6E6E73]">
                  <Clock className="w-4 h-4" strokeWidth={1.5} />
                  <span>
                    Estimated time: {getTotalTime(skill)}
                  </span>
                </div>

                {/* Breakdown */}
                <div className="mt-2 text-[12px] text-[#6E6E73] ml-6">
                  {Math.floor(skill.taskTime / 60)}min task + {skill.questionTime}s questions
                </div>
              </motion.button>
            ))}
          </div>

          {/* Start Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-center"
          >
            <Button
              size="lg"
              onClick={handleStartVerification}
              disabled={!selectedSkill}
              className="text-[16px] font-medium min-w-[200px]"
            >
              Start Verification
            </Button>
            {!selectedSkill && (
              <p className="text-[14px] text-[#6E6E73] mt-4">
                Select a skill to continue
              </p>
            )}
          </motion.div>

          {/* Info Notice */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-12 max-w-[600px] mx-auto bg-white rounded-[18px] p-6 border border-[rgba(0,0,0,0.08)]"
          >
            <h4 className="text-[14px] font-semibold text-[#1D1D1F] mb-2">
              What to expect:
            </h4>
            <ul className="text-[14px] text-[#6E6E73] space-y-2">
              <li className="flex gap-2">
                <span className="text-[#0F7B5F]">•</span>
                <span>Complete a practical task in your own words</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#0F7B5F]">•</span>
                <span>Answer AI questions about your solution</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#0F7B5F]">•</span>
                <span>Integrity checks detect and flag suspicious behavior</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#0F7B5F]">•</span>
                <span>Earn a Verified Skill Card for your wallet</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
