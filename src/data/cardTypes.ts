export type CardType = 'progress' | 'hazard' | 'special';

export interface BaseCard {
  id: string;
  name: string;
  type: CardType;
  description?: string;
}

export interface ProgressCard extends BaseCard {
  type: 'progress';
  value: number; // elevation gained
}

export interface HazardCard extends BaseCard {
  type: 'hazard';
  effect: 'bust' | 'fall' | 'endTurn' | 'loseSafeClimb';
}

export interface SpecialCard extends BaseCard {
  type: 'special';
  effect: 'safeClimb' | 'scout' | 'rope' | 'jackpot';
}

export type ClimbCard = ProgressCard | HazardCard | SpecialCard;