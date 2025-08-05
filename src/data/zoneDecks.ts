import { ClimbCard } from './cardTypes';

export interface ZoneDeck {
  zoneName: string;
  elevationRange: [number, number];
  cards: ClimbCard[];
}

// Example Base Camp Deck
export const baseCampDeck: ZoneDeck = {
  zoneName: 'Base Camp',
  elevationRange: [17500, 19000],
  cards: [
    { id: 'p1', name: '+500ft', type: 'progress', value: 500 },
    { id: 'p2', name: '+1000ft', type: 'progress', value: 1000 },
    { id: 'h1', name: 'Snow Squall', type: 'hazard', effect: 'endTurn' },
    { id: 's1', name: 'Safe Climb', type: 'special', effect: 'safeClimb' },
    // Add more cards as needed
  ]
};