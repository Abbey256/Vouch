// Lab.tsx — Skill verification lab: Pre-flight → Task → Questions → Verdict

import { useEffect, useRef, useState } from 'react';
import { Navigate, useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Monitor, AlertTriangle, Check, Clock, Shield, Flag, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import CountdownRing from '../components/CountdownRing';
import IntegrityStatusBar from '../components/IntegrityStatusBar';
import useProctorGuard from '../hooks/useProctorGuard';
import {
  finalVerdict,
  generateLab,
  getCurrentPersonProfile,
  inspectAndInterrogate,
  saveSkillVerification,
} from '../lib/api';
import type { LabTemplate, InspectResult, DefenseQA, FinalVerdict as FinalVerdictType, SkillVerification } from '../lib/types';

type LabScreen = 'loading' | 'mobile-block' | 'preflight' | 'task' | 'question1' | 'question2' | 'verdict';

export default function Lab() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const currentProfile = getCurrentPersonProfile();
  const [screen, setScreen] = useState<LabScreen>('loading');
  const [labTemplate, setLabTemplate] = useState<LabTemplate | null>(null);
  const [submission, setSubmission] = useState('');
  const [inspectResult, setInspectResult] = useState<InspectResult | null>(null);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [answers, setAnswers] = useState<DefenseQA[]>([]);
  const [verdict, setVerdict] = useState<FinalVerdictType | null>(null);
  const [newVerificationId, setNewVerificationId] = useState<string | null>(null);
  const [saveError, setSaveError] = useState('');
  const [taskTimeRemaining, setTaskTimeRemaining] = useState(180);
  const [questionTimeRemaining, setQuestionTimeRemaining] = useState(35);
  
  // Proctor guard hook for telemetry
  const {
    telemetry,
    incrementTabExit,
    incrementBlur,
    incrementFullscreenExit,
    incrementPasteAttempt,
    stageDemoMode,
  } = useProctorGuard();
  const currentAnswerRef = useRef('');
  const questionSubmittedRef = useRef(false);
  const taskSubmittedRef = useRef(false);

  // Check screen size
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Extract skill from sessionId (e.g., "excel-ops" or "js-bug-fix")
  const skill = sessionId?.includes('excel') ? 'Business Operations (Excel)' : 'JavaScript Bug Fix';

  // Load lab template
  useEffect(() => {
    if (!isDesktop) {
      setScreen('mobile-block');
      return;
    }

    const loadLab = async () => {
      try {
        const template = await generateLab(skill);
        setLabTemplate(template);
        setTaskTimeRemaining(template.timeLimit);
        setScreen('preflight');
      } catch (error) {
        console.error('Failed to load lab:', error);
        setScreen('preflight'); // Continue to preflight anyway
      }
    };

    loadLab();
  }, [skill, isDesktop]);

  // Pre-flight checks
  const [preflightWarnings, setPreflightWarnings] = useState<string[]>([]);

  useEffect(() => {
    if (screen !== 'preflight') return;

    const warnings: string[] = [];

    // Check if Chrome/Edge (fullscreen API support)
    const isChrome = /Chrome|Edg/.test(navigator.userAgent);
    if (!isChrome) {
      warnings.push('For best results, use Chrome or Edge browser');
    }

    // Check extended screen (multiple displays)
    if (telemetry.extendedScreen) {
      warnings.push('Extended screen detected (multiple displays)');
    }

    // Check fullscreen capability
    if (!document.fullscreenEnabled && !(document as any).webkitFullscreenEnabled) {
      warnings.push('Fullscreen not supported on this browser');
    }

    setPreflightWarnings(warnings);
  }, [screen, telemetry.extendedScreen]);

  // Start verification (enter fullscreen)
  const startVerification = async () => {
    if (labTemplate) setTaskTimeRemaining(labTemplate.timeLimit);
    taskSubmittedRef.current = false;

    try {
      const elem = document.documentElement;
      if (elem.requestFullscreen) {
        await elem.requestFullscreen();
      } else if ((elem as any).webkitRequestFullscreen) {
        await (elem as any).webkitRequestFullscreen();
      }
    } catch (error) {
      console.warn('Fullscreen request failed:', error);
    }

    setScreen('task');
  };

  // Telemetry: track tab visibility changes
  useEffect(() => {
    if (screen !== 'task' && screen !== 'question1' && screen !== 'question2') return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        incrementTabExit();
      }
    };

    const handleBlur = () => {
      incrementBlur();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleBlur);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleBlur);
    };
  }, [screen, incrementTabExit, incrementBlur]);

  // Telemetry: track fullscreen exits
  useEffect(() => {
    if (screen !== 'task' && screen !== 'question1' && screen !== 'question2') return;

    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && !(document as any).webkitFullscreenElement) {
        incrementFullscreenExit();
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
    };
  }, [screen, incrementFullscreenExit]);

  // Task countdown timer
  useEffect(() => {
    if (screen !== 'task') return;

    const interval = setInterval(() => {
      setTaskTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [screen]);

  // Question countdown timer
  useEffect(() => {
    if (screen !== 'question1' && screen !== 'question2') return;

    const interval = window.setInterval(() => {
      setQuestionTimeRemaining(prev => Math.max(0, prev - 1));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [screen]);

  // Submit task
  const submitTask = async () => {
    if (!labTemplate || taskSubmittedRef.current) return;

    taskSubmittedRef.current = true;
    setScreen('loading');

    try {
      const result = await inspectAndInterrogate(
        labTemplate.brokenArtifact,
        submission,
        labTemplate.skillName
      );
      setInspectResult(result);
      setScreen('question1');
    } catch (error) {
      console.error('Failed to inspect submission:', error);
      // Continue with fallback
      setScreen('question1');
    }
  };

  useEffect(() => {
    if (screen === 'task' && taskTimeRemaining === 0) {
      void submitTask();
    }
  }, [screen, taskTimeRemaining]);

  // Submit question answer
  const handleQuestionSubmit = async () => {
    if (!inspectResult || questionSubmittedRef.current) return;

    questionSubmittedRef.current = true;
    const questionIndex = screen === 'question1' ? 0 : 1;
    const question = inspectResult.questions[questionIndex];

    const qa: DefenseQA = {
      id: question.id,
      question: question.question,
      answer: currentAnswerRef.current.trim() || '(No answer provided)',
      mustMention: question.mustMention,
    };

    const updatedAnswers = [...answers, qa];
    setAnswers(updatedAnswers);
    currentAnswerRef.current = '';
    setCurrentAnswer('');

    if (screen === 'question1') {
      questionSubmittedRef.current = false;
      setQuestionTimeRemaining(35);
      setScreen('question2');
    } else {
      // Move to verdict
      setScreen('loading');
      await generateVerdict(updatedAnswers);
    }
  };

  useEffect(() => {
    if (
      questionTimeRemaining === 0 &&
      (screen === 'question1' || screen === 'question2')
    ) {
      void handleQuestionSubmit();
    }
  }, [screen, questionTimeRemaining]);

  // Generate final verdict
  const generateVerdict = async (finalAnswers: DefenseQA[]) => {
    if (!labTemplate) return;
    if (!currentProfile) {
      throw new Error('A signed-up demo profile is required to save this skill card.');
    }

    try {
      const result = await finalVerdict(
        submission,
        finalAnswers,
        telemetry,
        labTemplate.skillName
      );
      setVerdict(result);
      
      // Save to wallet if VERIFIED or NEEDS_REVIEW
      if (result.status === 'VERIFIED' || result.status === 'NEEDS_REVIEW') {
        const newVerification: SkillVerification = {
          id: `verif-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          profile_id: currentProfile.id,
          skill_name: labTemplate.skillName,
          lab_prompt: labTemplate.taskTitle,
          user_submission: submission,
          defense_qa_json: finalAnswers,
          telemetry_json: telemetry,
          score: result.confidence,
          status: result.status,
          verified_at: new Date().toISOString(),
        };

        try {
          saveSkillVerification(newVerification);
          setNewVerificationId(newVerification.id);
        } catch (error) {
          console.error('Failed to save the verified skill card:', error);
          setSaveError('Your result is ready, but the skill card could not be saved in this browser.');
          setScreen('verdict');
          return;
        }

        // Exit fullscreen
        try {
          if (document.fullscreenElement) {
            await document.exitFullscreen();
          } else if ((document as any).webkitFullscreenElement) {
            await (document as any).webkitExitFullscreen();
          }
        } catch (error) {
          console.warn('Exit fullscreen failed:', error);
        }

        setScreen('verdict');
        
      } else {
        // FLAGGED - no card saved
        setVerdict(result);
        setScreen('verdict');
      }
    } catch (error) {
      console.error('Failed to generate verdict:', error);
      setScreen('verdict');
    }
  };

  // Handle paste attempts (track in telemetry)
  const handlePaste = (e: React.ClipboardEvent) => {
    if (screen === 'question1' || screen === 'question2') {
      e.preventDefault();
      incrementPasteAttempt();
    }
  };

  if (!currentProfile) {
    return <Navigate replace to="/start/person" />;
  }

  // Render mobile block screen
  if (screen === 'mobile-block') {
    return (
      <div className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: '#0B0B0C' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <Monitor className="w-16 h-16 mx-auto mb-6 text-[#F5F5F7] opacity-40" strokeWidth={1.5} />
          <h1 className="text-2xl font-semibold mb-4 text-[#F5F5F7]" style={{ letterSpacing: '-0.02em' }}>
            Use a laptop for verification
          </h1>
          <p className="text-[#F5F5F7] opacity-70 leading-relaxed mb-8">
            Skill verification requires a desktop or laptop computer with a larger screen and fullscreen support.
          </p>
          <Button
            variant="secondary"
            onClick={() => navigate('/verify')}
            className="rounded-full"
          >
            Back to Verify
          </Button>
        </motion.div>
      </div>
    );
  }

  // Render loading screen
  if (screen === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0B0B0C' }}>
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#F5F5F7] border-t-transparent opacity-20" />
          <p className="mt-6 text-[#F5F5F7] opacity-60 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  // Render pre-flight screen
  if (screen === 'preflight' && labTemplate) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: '#0B0B0C' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl w-full"
        >
          <div
            className="p-8 rounded-3xl"
            style={{
              backgroundColor: 'rgba(28,28,30,0.72)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <div className="text-center mb-8">
              <Shield className="w-16 h-16 mx-auto mb-6 text-[#0F7B5F]" strokeWidth={1.5} />
              <h1 className="text-3xl font-semibold mb-3 text-[#F5F5F7]" style={{ letterSpacing: '-0.02em' }}>
                {labTemplate.skillName}
              </h1>
              <p className="text-[#F5F5F7] opacity-70">
                {labTemplate.taskTitle}
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-[#0F7B5F] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="text-[#F5F5F7] font-medium text-sm">Fullscreen Mode</p>
                  <p className="text-[#F5F5F7] opacity-60 text-sm">
                    The verification will run in fullscreen to ensure integrity
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#0F7B5F] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="text-[#F5F5F7] font-medium text-sm">Timed Sections</p>
                  <p className="text-[#F5F5F7] opacity-60 text-sm">
                    3 minutes for the task, 35 seconds per defense question
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Monitor className="w-5 h-5 text-[#0F7B5F] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="text-[#F5F5F7] font-medium text-sm">Integrity Tracking</p>
                  <p className="text-[#F5F5F7] opacity-60 text-sm">
                    Tab exits and screen changes are detected and flagged
                  </p>
                </div>
              </div>
            </div>

            {preflightWarnings.length > 0 && (
              <div
                className="p-4 rounded-2xl mb-6"
                style={{ backgroundColor: 'rgba(180,83,9,0.15)', border: '1px solid rgba(180,83,9,0.3)' }}
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-[#B45309] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div className="flex-1">
                    <p className="text-[#F5F5F7] font-medium text-sm mb-2">Warnings</p>
                    <ul className="space-y-1">
                      {preflightWarnings.map((warning, i) => (
                        <li key={i} className="text-[#F5F5F7] opacity-70 text-sm">
                          • {warning}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            <Button
              onClick={startVerification}
              className="w-full rounded-full h-12 text-base font-medium"
              style={{ backgroundColor: '#0F7B5F' }}
            >
              Start Verification
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Render task screen
  if (screen === 'task' && labTemplate) {
    return (
      <div className="min-h-screen p-8" style={{ backgroundColor: '#0B0B0C' }}>
        {/* Integrity Status Bar */}
        <IntegrityStatusBar
          telemetry={telemetry}
          stageDemoMode={stageDemoMode}
        />

        <div className="max-w-4xl mx-auto">
          {/* Header with countdown */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-semibold text-[#F5F5F7] mb-1" style={{ letterSpacing: '-0.02em' }}>
                {labTemplate.taskTitle}
              </h1>
              <p className="text-[#F5F5F7] opacity-60 text-sm">
                {labTemplate.skillName}
              </p>
            </div>
            <CountdownRing totalSeconds={180} remainingSeconds={taskTimeRemaining} size={80} />
          </div>

          <div
            className="p-6 rounded-3xl mb-6"
            style={{
              backgroundColor: 'rgba(28,28,30,0.72)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <h2 className="text-lg font-semibold text-[#F5F5F7] mb-3">Scenario</h2>
            <p className="text-[#F5F5F7] opacity-80 leading-relaxed mb-6">
              {labTemplate.scenario}
            </p>

            <h3 className="text-base font-semibold text-[#F5F5F7] mb-3">Broken Artifact</h3>
            <pre
              className="p-4 rounded-2xl text-sm overflow-x-auto"
              style={{
                backgroundColor: 'rgba(0,0,0,0.3)',
                border: '1px solid rgba(255,255,255,0.08)',
                fontFamily: 'ui-monospace, monospace',
                color: '#F5F5F7',
              }}
            >
              {labTemplate.brokenArtifact}
            </pre>
          </div>

          <div
            className="p-6 rounded-3xl"
            style={{
              backgroundColor: 'rgba(28,28,30,0.72)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <h2 className="text-lg font-semibold text-[#F5F5F7] mb-3">Your Solution</h2>
            <textarea
              autoFocus
              value={submission}
              onChange={(e) => setSubmission(e.target.value)}
              placeholder="Explain what you found and how you fixed it..."
              className="w-full h-48 p-4 rounded-2xl resize-none text-[#F5F5F7] placeholder-[#F5F5F7] placeholder-opacity-40"
              style={{
                backgroundColor: 'rgba(0,0,0,0.3)',
                border: '1px solid rgba(255,255,255,0.1)',
                fontFamily: 'ui-monospace, monospace',
              }}
            />

            <div className="flex items-center justify-between mt-4">
              <p className="text-[#F5F5F7] opacity-60 text-sm">
                {taskTimeRemaining > 0
                  ? `${Math.floor(taskTimeRemaining / 60)}:${(taskTimeRemaining % 60).toString().padStart(2, '0')} remaining`
                  : 'Time expired'}
              </p>
              <Button
                onClick={submitTask}
                disabled={!submission.trim() || taskTimeRemaining === 0}
                className="rounded-full px-8 h-11 font-medium"
                style={{ backgroundColor: '#0F7B5F' }}
              >
                Submit Task
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render question screens
  if ((screen === 'question1' || screen === 'question2') && inspectResult) {
    const questionIndex = screen === 'question1' ? 0 : 1;
    const question = inspectResult.questions[questionIndex];
    const questionNumber = questionIndex + 1;

    return (
      <div className="min-h-screen flex items-center justify-center p-8" style={{ backgroundColor: '#0B0B0C' }}>
        {/* Integrity Status Bar */}
        <IntegrityStatusBar
          telemetry={telemetry}
          stageDemoMode={stageDemoMode}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl w-full"
        >
          {/* Header with countdown */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-[#F5F5F7] opacity-60 text-sm mb-1">Defense Question {questionNumber} of 2</p>
              <h1 className="text-2xl font-semibold text-[#F5F5F7]" style={{ letterSpacing: '-0.02em' }}>
                Explain your work
              </h1>
            </div>
            <CountdownRing totalSeconds={35} remainingSeconds={questionTimeRemaining} size={80} />
          </div>

          <div
            className="p-8 rounded-3xl"
            style={{
              backgroundColor: 'rgba(28,28,30,0.72)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <div className="mb-6">
              <p className="text-[#F5F5F7] text-lg leading-relaxed">
                {question.question}
              </p>
            </div>

            <textarea
              autoFocus
              value={currentAnswer}
              onChange={(e) => {
                currentAnswerRef.current = e.target.value;
                setCurrentAnswer(e.target.value);
              }}
              onPaste={handlePaste}
              placeholder="Type your answer here... (paste disabled)"
              className="w-full h-40 p-4 rounded-2xl resize-none text-[#F5F5F7] placeholder-[#F5F5F7] placeholder-opacity-40 mb-4"
              style={{
                backgroundColor: 'rgba(0,0,0,0.3)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            />

            <div className="flex items-center justify-between">
              <p className="text-[#F5F5F7] opacity-60 text-sm">
                {questionTimeRemaining > 0
                  ? `${questionTimeRemaining} seconds remaining`
                  : 'Time expired — submitting...'}
              </p>
              <Button
                onClick={handleQuestionSubmit}
                disabled={questionTimeRemaining === 0}
                className="rounded-full px-8 h-11 font-medium"
                style={{ backgroundColor: '#0F7B5F' }}
              >
                {questionNumber === 2 ? 'Submit & Finish' : 'Next Question'}
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // Render verdict screen
  if (screen === 'verdict' && verdict) {
    const isVerified = verdict.status === 'VERIFIED' || verdict.status === 'NEEDS_REVIEW';
    const isFlagged = verdict.status === 'FLAGGED';

    return (
      <div className="min-h-screen flex items-center justify-center p-8" style={{ backgroundColor: '#0B0B0C' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full"
        >
          <div
            className="p-8 rounded-3xl text-center"
            style={{
              backgroundColor: 'rgba(28,28,30,0.72)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            {/* Icon */}
            {isVerified && !isFlagged && (
              <div className="w-20 h-20 rounded-full bg-[#0F7B5F] bg-opacity-20 flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-[#0F7B5F]" strokeWidth={2} />
              </div>
            )}
            {verdict.status === 'NEEDS_REVIEW' && (
              <div className="w-20 h-20 rounded-full bg-[#B45309] bg-opacity-20 flex items-center justify-center mx-auto mb-6">
                <AlertCircle className="w-10 h-10 text-[#B45309]" strokeWidth={2} />
              </div>
            )}
            {isFlagged && (
              <div className="w-20 h-20 rounded-full bg-[#B42318] bg-opacity-20 flex items-center justify-center mx-auto mb-6">
                <Flag className="w-10 h-10 text-[#B42318]" strokeWidth={2} />
              </div>
            )}

            {/* Status */}
            <h1 className="text-3xl font-semibold mb-3 text-[#F5F5F7]" style={{ letterSpacing: '-0.02em' }}>
              {verdict.status === 'VERIFIED' && 'Skill Verified'}
              {verdict.status === 'NEEDS_REVIEW' && 'Needs Review'}
              {verdict.status === 'FLAGGED' && 'Flagged for Review'}
            </h1>

            <p className="text-[#F5F5F7] opacity-70 text-lg mb-2">
              Confidence: {verdict.confidence}%
            </p>

            <p className="text-[#F5F5F7] opacity-60 text-sm mb-8">
              {verdict.badgeSummary}
            </p>

            {saveError && (
              <p className="mb-6 text-sm text-[#F5F5F7]" role="alert">
                {saveError}
              </p>
            )}

            {/* Transcript summary */}
            <div
              className="p-6 rounded-2xl mb-8 text-left"
              style={{
                backgroundColor: 'rgba(0,0,0,0.3)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <h2 className="text-base font-semibold text-[#F5F5F7] mb-3">Summary</h2>
              <p className="text-[#F5F5F7] opacity-80 text-sm leading-relaxed">
                {verdict.transcriptSummary}
              </p>
            </div>

            {/* Actions */}
            {isVerified && !isFlagged && !saveError && (
              <Button
                onClick={() => {
                  const newCardQuery = newVerificationId ? `?new=${newVerificationId}` : '';
                  navigate(`/u/${currentProfile.slug}${newCardQuery}`);
                }}
                className="w-full rounded-full h-12 text-base font-medium"
                style={{ backgroundColor: '#0F7B5F' }}
              >
                View Your Wallet
              </Button>
            )}

            {saveError && (
              <Button
                onClick={() => navigate('/verify')}
                variant="secondary"
                className="w-full rounded-full"
              >
                Return to verification
              </Button>
            )}

            {isFlagged && (
              <div className="space-y-3">
                <p className="text-[#F5F5F7] opacity-70 text-sm mb-4">
                  Nothing was added to your wallet. Retake available.
                </p>
                <Button
                  onClick={() => navigate('/verify')}
                  className="w-full rounded-full h-12 text-base font-medium"
                  style={{ backgroundColor: '#0F7B5F' }}
                >
                  Back to Verify
                </Button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  return null;
}
