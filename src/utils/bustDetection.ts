import { ClimbCard } from '../data/cardTypes';

export interface BustResult {
  isBust: boolean;
  reason: string;
}

export function bustDetection(drawnCards: ClimbCard[]): BustResult {
  // Check for duplicate progress cards (same name)
  const progressCardNames = drawnCards
    .filter(card => card.type === 'progress')
    .map(card => card.name);
  
  const seenProgressNames = new Set<string>();
  for (const name of progressCardNames) {
    if (seenProgressNames.has(name)) {
      return {
        isBust: true,
        reason: `Duplicate progress card: ${name}`
      };
    }
    seenProgressNames.add(name);
  }

  // Check for bust hazard cards
  const bustHazards = drawnCards.filter(card => 
    card.type === 'hazard' && card.effect === 'bust'
  );

  if (bustHazards.length > 0) {
    return {
      isBust: true,
      reason: `Bust hazard: ${bustHazards[0].name}`
    };
  }

  // Check for fall hazard cards
  const fallHazards = drawnCards.filter(card => 
    card.type === 'hazard' && card.effect === 'fall'
  );

  if (fallHazards.length > 0) {
    return {
      isBust: true,
      reason: `Fall hazard: ${fallHazards[0].name}`
    };
  }

  return {
    isBust: false,
    reason: ''
  };
}

// Legacy functions for backward compatibility
export function detectProgressBust(drawnCards: ClimbCard[]): boolean {
  return bustDetection(drawnCards).isBust;
}

export function detectHazardBust(card: ClimbCard): boolean {
  return card.type === 'hazard' && (card.effect === 'bust' || card.effect === 'fall');
}