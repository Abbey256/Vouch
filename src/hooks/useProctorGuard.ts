// useProctorGuard.ts — Integrity telemetry hook for Lab screen
// Detects and flags: tab exits, window blur, fullscreen exit, paste attempts, extended screen
// Stage Demo Mode ignores only the extended-screen signal during verdict evaluation.

import { useEffect, useRef, useState } from 'react';
import type { Telemetry } from '../lib/types';

export default function useProctorGuard() {
  const [stageDemoMode, setStageDemoMode] = useState(false);
  
  const telemetryRef = useRef<Telemetry>({
    tabExits: 0,
    blurs: 0,
    fullscreenExits: 0,
    pasteAttempts: 0,
    extendedScreen: false,
    stageDemoMode: false,
  });

  // Keyboard shortcut for Stage Demo Mode: Ctrl+Shift+D (or Cmd+Shift+D on Mac)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.shiftKey && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        setStageDemoMode(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Check for extended screen on mount
  useEffect(() => {
    // Chrome/Edge only: window.screen.isExtended
    const checkExtendedScreen = () => {
      const screen = window.screen as any;
      if (typeof screen.isExtended === 'boolean') {
        telemetryRef.current.extendedScreen = screen.isExtended;
      } else {
        // Fallback: check if available dimensions suggest multiple displays
        const hasExtended =
          screen.availWidth > screen.width || screen.availHeight > screen.height;
        telemetryRef.current.extendedScreen = hasExtended;
      }
    };

    checkExtendedScreen();
  }, []);

  // Update stageDemoMode in telemetry when toggled
  useEffect(() => {
    telemetryRef.current.stageDemoMode = stageDemoMode;
  }, [stageDemoMode]);

  // Increment functions
  const incrementTabExit = () => {
    telemetryRef.current.tabExits += 1;
  };

  const incrementBlur = () => {
    telemetryRef.current.blurs += 1;
  };

  const incrementFullscreenExit = () => {
    telemetryRef.current.fullscreenExits += 1;
  };

  const incrementPasteAttempt = () => {
    telemetryRef.current.pasteAttempts += 1;
  };

  const toggleStageDemoMode = () => {
    setStageDemoMode((prev) => !prev);
  };

  return {
    telemetry: telemetryRef.current,
    incrementTabExit,
    incrementBlur,
    incrementFullscreenExit,
    incrementPasteAttempt,
    stageDemoMode,
    toggleStageDemoMode,
  };
}
