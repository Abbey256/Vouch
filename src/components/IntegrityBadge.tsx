import { Monitor, Eye, PenLine, Smartphone } from 'lucide-react';
import type { Telemetry } from '@/lib/types';

interface IntegrityBadgeProps {
  telemetry: Telemetry;
  answeredCount: number;
  totalQuestions: number;
  compact?: boolean;
}

export function IntegrityBadge({ 
  telemetry, 
  answeredCount, 
  totalQuestions,
  compact = false 
}: IntegrityBadgeProps) {
  const items = [
    {
      icon: Eye,
      text: telemetry.tabExits === 0 
        ? '0 tab exits' 
        : `${telemetry.tabExits} tab ${telemetry.tabExits === 1 ? 'exit' : 'exits'}`,
      flag: telemetry.tabExits > 0
    },
    {
      icon: Monitor,
      text: telemetry.extendedScreen ? 'extended screen' : 'single screen',
      flag: telemetry.extendedScreen
    },
    {
      icon: PenLine,
      text: `${answeredCount}/${totalQuestions} answers`,
      flag: answeredCount < totalQuestions
    }
  ];

  // Add optional telemetry items
  if (telemetry.pasteAttempts > 0) {
    items.push({
      icon: PenLine,
      text: `${telemetry.pasteAttempts} paste ${telemetry.pasteAttempts === 1 ? 'attempt' : 'attempts'}`,
      flag: true
    });
  }

  if (telemetry.faceIssues && telemetry.faceIssues > 0) {
    items.push({
      icon: Eye,
      text: `${telemetry.faceIssues} face ${telemetry.faceIssues === 1 ? 'issue' : 'issues'}`,
      flag: true
    });
  }

  if (telemetry.phoneHits && telemetry.phoneHits > 0) {
    items.push({
      icon: Smartphone,
      text: `${telemetry.phoneHits} phone ${telemetry.phoneHits === 1 ? 'detection' : 'detections'}`,
      flag: true
    });
  }

  if (compact) {
    return (
      <div className="flex items-center gap-1 text-xs text-white/90">
        {items.map((item, idx) => (
          <span key={idx} className={item.flag ? 'text-amber-200' : ''}>
            {item.text}
            {idx < items.length - 1 && ' · '}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      {items.map((item, idx) => {
        const Icon = item.icon;
        return (
          <div 
            key={idx}
            className={`flex items-center gap-1.5 text-sm ${
              item.flag ? 'text-[#B45309]' : 'text-[#6E6E73]'
            }`}
          >
            <Icon className="w-4 h-4" strokeWidth={1.5} />
            <span>{item.text}</span>
          </div>
        );
      })}
    </div>
  );
}
