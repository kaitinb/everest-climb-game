import React from 'react';
import { motion } from 'framer-motion';
import { ClimbCard } from '../data/cardTypes';

interface CardProps {
  card: ClimbCard;
  isFlipped?: boolean;
  isClickable?: boolean;
  onClick?: () => void;
  className?: string;
}

const getCardColor = (card: ClimbCard): string => {
  switch (card.type) {
    case 'progress':
      return '#22c55e'; // Green
    case 'hazard':
      return card.effect === 'bust' ? '#ef4444' : '#eab308'; // Red for bust, Yellow for other hazards
    case 'special':
      return '#3b82f6'; // Blue
    default:
      return '#6b7280'; // Gray
  }
};

const getCardIcon = (card: ClimbCard): string => {
  switch (card.type) {
    case 'progress':
      return '🏔️';
    case 'hazard':
      switch (card.effect) {
        case 'bust':
          return '💥';
        case 'fall':
          return '⬇️';
        case 'endTurn':
          return '⏸️';
        case 'loseSafeClimb':
          return '🛡️';
        default:
          return '⚠️';
      }
    case 'special':
      switch (card.effect) {
        case 'safeClimb':
          return '🛡️';
        case 'scout':
          return '👁️';
        case 'rope':
          return '🧗';
        case 'jackpot':
          return '💰';
        default:
          return '✨';
      }
    default:
      return '❓';
  }
};

const getCardValue = (card: ClimbCard): string => {
  if (card.type === 'progress') {
    return `+${card.value}ft`;
  }
  return '';
};

export const Card: React.FC<CardProps> = ({
  card,
  isFlipped = false,
  isClickable = false,
  onClick,
  className = ''
}) => {
  const cardColor = getCardColor(card);
  const cardIcon = getCardIcon(card);
  const cardValue = getCardValue(card);

  return (
    <motion.div
      className={`relative w-24 h-36 rounded-lg shadow-lg cursor-pointer select-none ${className}`}
      style={{
        background: `linear-gradient(135deg, ${cardColor}20, ${cardColor}40)`,
        border: `2px solid ${cardColor}`,
      }}
      whileHover={isClickable ? { scale: 1.05, y: -5 } : {}}
      whileTap={isClickable ? { scale: 0.95 } : {}}
      onClick={isClickable ? onClick : undefined}
      initial={{ rotateY: 0 }}
      animate={{ rotateY: isFlipped ? 180 : 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      {/* Card Back (when not flipped) */}
      {!isFlipped && (
        <motion.div
          className="absolute inset-0 rounded-lg flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #1e293b, #334155)',
            border: '2px solid #475569'
          }}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="text-white text-2xl">🏔️</div>
        </motion.div>
      )}

      {/* Card Front (when flipped) */}
      {isFlipped && (
        <motion.div
          className="absolute inset-0 rounded-lg p-2 flex flex-col items-center justify-center text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            background: `linear-gradient(135deg, ${cardColor}10, ${cardColor}30)`,
            transform: 'rotateY(180deg)'
          }}
        >
          {/* Card Icon */}
          <div className="text-3xl mb-1">{cardIcon}</div>
          
          {/* Card Name */}
          <div 
            className="text-xs font-bold mb-1 px-1"
            style={{ color: cardColor }}
          >
            {card.name}
          </div>
          
          {/* Card Value */}
          {cardValue && (
            <div 
              className="text-lg font-bold"
              style={{ color: cardColor }}
            >
              {cardValue}
            </div>
          )}
          
          {/* Card Description */}
          {card.description && (
            <div className="text-xs text-gray-600 mt-1 px-1">
              {card.description}
            </div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}; 