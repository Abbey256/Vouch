import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SkillCard } from './SkillCard';
import type { SkillVerification } from '@/lib/types';

interface CardStackProps {
  verifications: SkillVerification[];
  onCardClick?: (verification: SkillVerification) => void;
  newCardId?: string; // ID of newly added card to animate
}

const CARD_PEEK_HEIGHT = 64; // How much of each card shows when stacked

export function CardStack({ verifications, onCardClick, newCardId }: CardStackProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleCardClick = (verification: SkillVerification) => {
    if (expandedId === verification.id) {
      setExpandedId(null);
    } else {
      setExpandedId(verification.id);
    }
    onCardClick?.(verification);
  };

  if (verifications.length === 0) {
    return (
      <div className="text-center py-16 text-[#6E6E73]">
        <p className="text-base">No verified skills yet</p>
        <p className="text-sm mt-2">Complete a lab to earn your first Verified Skill Card</p>
      </div>
    );
  }

  return (
    <div className="relative w-full max-w-[400px] mx-auto">
      <AnimatePresence initial={false}>
        {verifications.map((verification, index) => {
          const isExpanded = expandedId === verification.id;
          const isNew = newCardId === verification.id;
          const zIndex = verifications.length - index;
          
          // Calculate vertical offset for stacking
          let yOffset = 0;
          if (!isExpanded) {
            // Count how many cards are above this one
            const cardsAbove = verifications.slice(0, index).length;
            yOffset = cardsAbove * CARD_PEEK_HEIGHT;
          } else {
            // When expanded, center it and push others down
            const cardsAbove = verifications.slice(0, index).length;
            yOffset = cardsAbove * CARD_PEEK_HEIGHT;
          }

          return (
            <motion.div
              key={verification.id}
              layout
              initial={isNew ? {
                y: 100,
                opacity: 0,
                scale: 0.9,
                boxShadow: '0 0 60px rgba(15, 123, 95, 0.4)'
              } : false}
              animate={{
                y: yOffset,
                opacity: 1,
                scale: isExpanded ? 1.02 : 1,
                zIndex,
                boxShadow: isNew 
                  ? '0 0 40px rgba(15, 123, 95, 0.3)' 
                  : '0 1px 2px rgba(0,0,0,0.04)'
              }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 30,
                duration: isNew ? 0.4 : undefined
              }}
              style={{
                position: index === 0 ? 'relative' : 'absolute',
                top: 0,
                left: 0,
                right: 0,
              }}
            >
              <SkillCard
                verification={verification}
                onClick={() => handleCardClick(verification)}
              />
            </motion.div>
          );
        })}
      </AnimatePresence>
      
      {/* Spacer for stacked cards */}
      <div 
        style={{ 
          height: verifications.length > 1 
            ? `${(verifications.length - 1) * CARD_PEEK_HEIGHT}px` 
            : 0 
        }} 
      />
    </div>
  );
}
