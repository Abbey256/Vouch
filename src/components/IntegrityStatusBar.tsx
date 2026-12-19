// IntegrityStatusBar.tsx — Floating glass status bar for Lab integrity monitoring
// Shows live telemetry indicators and discrete Stage Demo Mode indicator (toggled by Ctrl+Shift+D)

import { Eye, Focus, Maximize2, Clipboard, Monitor, Sparkles } from 'lucide-react';
import type { Telemetry } from '../lib/types';

interface IntegrityStatusBarProps {
  telemetry: Telemetry;
  stageDemoMode: boolean;
}

export default function IntegrityStatusBar({
  telemetry,
  stageDemoMode,
}: IntegrityStatusBarProps) {
  return (
    <div
      className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded-full flex items-center gap-6"
      style={{
        backgroundColor: 'rgba(28,28,30,0.72)',
        backdropFilter: 'blur(20px) saturate(180%)',
        border: '1px solid rgba(255,255,255,0.1)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
      }}
    >
      {/* Label */}
      <span className="text-[#F5F5F7] text-sm font-medium opacity-60">
        Integrity Monitor
      </span>

      {/* Divider */}
      <div
        className="h-6 w-px"
        style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
      />

      {/* Telemetry indicators */}
      <div className="flex items-center gap-4">
        {/* Tab exits */}
        <div
          className="flex items-center gap-2"
          title="Tab exits"
        >
          <Eye className="w-4 h-4 text-[#F5F5F7] opacity-60" strokeWidth={1.5} />
          <span
            className={`text-sm font-medium ${
              telemetry.tabExits > 0 ? 'text-[#B42318]' : 'text-[#F5F5F7] opacity-60'
            }`}
          >
            {telemetry.tabExits}
          </span>
        </div>

        {/* Blurs */}
        <div
          className="flex items-center gap-2"
          title="Window blurs"
        >
          <Focus className="w-4 h-4 text-[#F5F5F7] opacity-60" strokeWidth={1.5} />
          <span
            className={`text-sm font-medium ${
              telemetry.blurs > 0 ? 'text-[#B42318]' : 'text-[#F5F5F7] opacity-60'
            }`}
          >
            {telemetry.blurs}
          </span>
        </div>

        {/* Fullscreen exits */}
        <div
          className="flex items-center gap-2"
          title="Fullscreen exits"
        >
          <Maximize2 className="w-4 h-4 text-[#F5F5F7] opacity-60" strokeWidth={1.5} />
          <span
            className={`text-sm font-medium ${
              telemetry.fullscreenExits > 0 ? 'text-[#B42318]' : 'text-[#F5F5F7] opacity-60'
            }`}
          >
            {telemetry.fullscreenExits}
          </span>
        </div>

        {/* Paste attempts */}
        <div
          className="flex items-center gap-2"
          title="Paste attempts"
        >
          <Clipboard className="w-4 h-4 text-[#F5F5F7] opacity-60" strokeWidth={1.5} />
          <span
            className={`text-sm font-medium ${
              telemetry.pasteAttempts > 0 ? 'text-[#B42318]' : 'text-[#F5F5F7] opacity-60'
            }`}
          >
            {telemetry.pasteAttempts}
          </span>
        </div>

        {/* Extended screen indicator */}
        {telemetry.extendedScreen && (
          <div
            className="flex items-center gap-2"
            title="Extended screen detected"
          >
            <Monitor className="w-4 h-4 text-[#B45309]" strokeWidth={1.5} />
          </div>
        )}
      </div>

      {/* Divider (only show if Stage Demo Mode is ON) */}
      {stageDemoMode && (
        <div
          className="h-6 w-px"
          style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
        />
      )}

      {/* Stage Demo Mode indicator (discrete, only visible when active) */}
      {stageDemoMode && (
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-full"
          style={{
            backgroundColor: 'rgba(15,123,95,0.2)',
            border: '1px solid rgba(15,123,95,0.3)',
          }}
          title="Stage Demo Mode: ON (Ctrl+Shift+D to toggle)"
        >
          <Sparkles className="w-4 h-4 text-[#0F7B5F]" strokeWidth={1.5} />
          <span className="text-xs font-medium text-[#0F7B5F]">
            Demo
          </span>
        </div>
      )}
    </div>
  );
}
