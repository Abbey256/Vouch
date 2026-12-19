import { motion } from 'framer-motion';

interface VouchSpinnerProps {
  size?: number;
  className?: string;
}

export function VouchSpinner({ size = 32, className = '' }: VouchSpinnerProps) {
  // SVG path for the V shape (simplified version of Vouch logo)
  const vPath = "M2 2 L10 18 L18 2";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Loading"
    >
      <defs>
        <linearGradient id="vouch-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0E7A8A" /> {/* Teal */}
          <stop offset="100%" stopColor="#1DBF84" /> {/* Green */}
        </linearGradient>
      </defs>
      
      <motion.path
        d={vPath}
        stroke="url(#vouch-gradient)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{
          pathLength: [0, 1, 1, 0],
        }}
        transition={{
          duration: 2,
          ease: "easeInOut",
          repeat: Infinity,
          repeatDelay: 0.2,
        }}
      />
    </svg>
  );
}
