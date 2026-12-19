// CountdownRing.tsx — Circular countdown timer for Lab screens

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface CountdownRingProps {
  totalSeconds: number;
  remainingSeconds: number;
  size?: number;
}

export default function CountdownRing({
  totalSeconds,
  remainingSeconds,
  size = 80,
}: CountdownRingProps) {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  // Calculate progress (0 to 1)
  const progress = remainingSeconds / totalSeconds;
  
  // Color based on remaining time
  let color = '#0F7B5F'; // Green (accent)
  if (remainingSeconds <= 5) {
    color = '#B42318'; // Red (danger)
  } else if (remainingSeconds <= 10) {
    color = '#B45309'; // Amber (warning)
  }

  const strokeWidth = 4;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      {/* Background circle */}
      <svg
        width={size}
        height={size}
        className="absolute"
        style={{ transform: 'rotate(-90deg)' }}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(245,245,247,0.15)"
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        {mounted && (
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.5, ease: 'linear' }}
            style={{
              strokeDasharray: circumference,
            }}
          />
        )}
      </svg>
      
      {/* Time remaining text */}
      <div className="absolute flex flex-col items-center justify-center">
        <div className="text-2xl font-semibold tracking-tight" style={{ color }}>
          {remainingSeconds}
        </div>
        <div className="text-xs text-[#F5F5F7] opacity-60">sec</div>
      </div>
    </div>
  );
}
