import { ClimbCard, ProgressCard, HazardCard, SpecialCard } from './cardTypes';

// Helper function to create card IDs
const createCardId = (type: string, zone: string, index: number) => 
  `${zone}-${type}-${index}`;

// Base Camp Deck (17,500 - 20,000 ft) - Large progress, low risk
export const BASE_CAMP_DECK: ClimbCard[] = [
  // Progress Cards (Large values, low risk)
  { id: createCardId('progress', 'base-camp', 1), name: 'Steady Climb', type: 'progress', value: 800, description: 'A solid ascent' },
  { id: createCardId('progress', 'base-camp', 2), name: 'Steady Climb', type: 'progress', value: 800, description: 'A solid ascent' },
  { id: createCardId('progress', 'base-camp', 3), name: 'Steady Climb', type: 'progress', value: 800, description: 'A solid ascent' },
  { id: createCardId('progress', 'base-camp', 4), name: 'Good Pace', type: 'progress', value: 600, description: 'Making good time' },
  { id: createCardId('progress', 'base-camp', 5), name: 'Good Pace', type: 'progress', value: 600, description: 'Making good time' },
  { id: createCardId('progress', 'base-camp', 6), name: 'Good Pace', type: 'progress', value: 600, description: 'Making good time' },
  { id: createCardId('progress', 'base-camp', 7), name: 'Strong Push', type: 'progress', value: 1000, description: 'Excellent progress' },
  { id: createCardId('progress', 'base-camp', 8), name: 'Strong Push', type: 'progress', value: 1000, description: 'Excellent progress' },
  
  // Hazard Cards (Mild)
  { id: createCardId('hazard', 'base-camp', 1), name: 'Light Wind', type: 'hazard', effect: 'endTurn', description: 'Wind picks up, time to rest' },
  { id: createCardId('hazard', 'base-camp', 2), name: 'Light Wind', type: 'hazard', effect: 'endTurn', description: 'Wind picks up, time to rest' },
  
  // Special Cards
  { id: createCardId('special', 'base-camp', 1), name: 'Summit Shield', type: 'special', effect: 'safeClimb', description: 'Protection from duplicate bust' },
];

// Icefall Deck (20,000 - 22,000 ft) - Mid progress, mild hazards
export const ICEFALL_DECK: ClimbCard[] = [
  // Progress Cards (Medium values)
  { id: createCardId('progress', 'icefall', 1), name: 'Ice Traverse', type: 'progress', value: 600, description: 'Careful crossing' },
  { id: createCardId('progress', 'icefall', 2), name: 'Ice Traverse', type: 'progress', value: 600, description: 'Careful crossing' },
  { id: createCardId('progress', 'icefall', 3), name: 'Ice Traverse', type: 'progress', value: 600, description: 'Careful crossing' },
  { id: createCardId('progress', 'icefall', 4), name: 'Crevice Jump', type: 'progress', value: 500, description: 'Leap across gap' },
  { id: createCardId('progress', 'icefall', 5), name: 'Crevice Jump', type: 'progress', value: 500, description: 'Leap across gap' },
  { id: createCardId('progress', 'icefall', 6), name: 'Rope Climb', type: 'progress', value: 700, description: 'Ascend fixed rope' },
  { id: createCardId('progress', 'icefall', 7), name: 'Rope Climb', type: 'progress', value: 700, description: 'Ascend fixed rope' },
  
  // Hazard Cards (Moderate)
  { id: createCardId('hazard', 'icefall', 1), name: 'Ice Fall', type: 'hazard', effect: 'fall', description: 'Ice breaks loose!' },
  { id: createCardId('hazard', 'icefall', 2), name: 'Crevice', type: 'hazard', effect: 'endTurn', description: 'Dangerous gap ahead' },
  { id: createCardId('hazard', 'icefall', 3), name: 'Crevice', type: 'hazard', effect: 'endTurn', description: 'Dangerous gap ahead' },
  
  // Special Cards
  { id: createCardId('special', 'icefall', 1), name: 'Scout', type: 'special', effect: 'scout', description: 'Look at next card' },
];

// Western Cwm Deck (22,000 - 24,000 ft) - Balanced mix, events start
export const WESTERN_CWM_DECK: ClimbCard[] = [
  // Progress Cards (Balanced)
  { id: createCardId('progress', 'western-cwm', 1), name: 'Snow Field', type: 'progress', value: 500, description: 'Trek through snow' },
  { id: createCardId('progress', 'western-cwm', 2), name: 'Snow Field', type: 'progress', value: 500, description: 'Trek through snow' },
  { id: createCardId('progress', 'western-cwm', 3), name: 'Snow Field', type: 'progress', value: 500, description: 'Trek through snow' },
  { id: createCardId('progress', 'western-cwm', 4), name: 'Ridge Walk', type: 'progress', value: 400, description: 'Careful ridge traverse' },
  { id: createCardId('progress', 'western-cwm', 5), name: 'Ridge Walk', type: 'progress', value: 400, description: 'Careful ridge traverse' },
  { id: createCardId('progress', 'western-cwm', 6), name: 'Camp Setup', type: 'progress', value: 600, description: 'Establish camp' },
  
  // Hazard Cards (More frequent)
  { id: createCardId('hazard', 'western-cwm', 1), name: 'Whiteout', type: 'hazard', effect: 'endTurn', description: 'Visibility drops to zero' },
  { id: createCardId('hazard', 'western-cwm', 2), name: 'Whiteout', type: 'hazard', effect: 'endTurn', description: 'Visibility drops to zero' },
  { id: createCardId('hazard', 'western-cwm', 3), name: 'Avalanche Risk', type: 'hazard', effect: 'fall', description: 'Snow instability detected' },
  { id: createCardId('hazard', 'western-cwm', 4), name: 'Avalanche Risk', type: 'hazard', effect: 'fall', description: 'Snow instability detected' },
  
  // Special Cards
  { id: createCardId('special', 'western-cwm', 1), name: 'Rope', type: 'special', effect: 'rope', description: 'Extra safety line' },
];

// Lhotse Face Deck (24,000 - 26,000 ft) - Small progress, more risk
export const LHOTSE_FACE_DECK: ClimbCard[] = [
  // Progress Cards (Smaller values)
  { id: createCardId('progress', 'lhotse-face', 1), name: 'Steep Climb', type: 'progress', value: 300, description: 'Vertical ascent' },
  { id: createCardId('progress', 'lhotse-face', 2), name: 'Steep Climb', type: 'progress', value: 300, description: 'Vertical ascent' },
  { id: createCardId('progress', 'lhotse-face', 3), name: 'Steep Climb', type: 'progress', value: 300, description: 'Vertical ascent' },
  { id: createCardId('progress', 'lhotse-face', 4), name: 'Rock Face', type: 'progress', value: 250, description: 'Technical climbing' },
  { id: createCardId('progress', 'lhotse-face', 5), name: 'Rock Face', type: 'progress', value: 250, description: 'Technical climbing' },
  { id: createCardId('progress', 'lhotse-face', 6), name: 'Rock Face', type: 'progress', value: 250, description: 'Technical climbing' },
  
  // Hazard Cards (High risk)
  { id: createCardId('hazard', 'lhotse-face', 1), name: 'Rock Fall', type: 'hazard', effect: 'fall', description: 'Rocks tumble down' },
  { id: createCardId('hazard', 'lhotse-face', 2), name: 'Rock Fall', type: 'hazard', effect: 'fall', description: 'Rocks tumble down' },
  { id: createCardId('hazard', 'lhotse-face', 3), name: 'Rock Fall', type: 'hazard', effect: 'fall', description: 'Rocks tumble down' },
  { id: createCardId('hazard', 'lhotse-face', 4), name: 'Exhaustion', type: 'hazard', effect: 'endTurn', description: 'Body gives out' },
  { id: createCardId('hazard', 'lhotse-face', 5), name: 'Exhaustion', type: 'hazard', effect: 'endTurn', description: 'Body gives out' },
  
  // Special Cards
  { id: createCardId('special', 'lhotse-face', 1), name: 'Jackpot', type: 'special', effect: 'jackpot', description: 'Double progress next card' },
];

// Death Zone Deck (26,000 - 29,000 ft) - High hazard, rare big progress
export const DEATH_ZONE_DECK: ClimbCard[] = [
  // Progress Cards (Rare, high value)
  { id: createCardId('progress', 'death-zone', 1), name: 'Summit Push', type: 'progress', value: 800, description: 'Final ascent to summit' },
  { id: createCardId('progress', 'death-zone', 2), name: 'Summit Push', type: 'progress', value: 800, description: 'Final ascent to summit' },
  { id: createCardId('progress', 'death-zone', 3), name: 'Hillary Step', type: 'progress', value: 600, description: 'Famous final obstacle' },
  { id: createCardId('progress', 'death-zone', 4), name: 'Hillary Step', type: 'progress', value: 600, description: 'Famous final obstacle' },
  { id: createCardId('progress', 'death-zone', 5), name: 'Thin Air', type: 'progress', value: 400, description: 'Every step is precious' },
  { id: createCardId('progress', 'death-zone', 6), name: 'Thin Air', type: 'progress', value: 400, description: 'Every step is precious' },
  
  // Hazard Cards (Very high risk)
  { id: createCardId('hazard', 'death-zone', 1), name: 'Altitude Sickness', type: 'hazard', effect: 'fall', description: 'Oxygen deprivation' },
  { id: createCardId('hazard', 'death-zone', 2), name: 'Altitude Sickness', type: 'hazard', effect: 'fall', description: 'Oxygen deprivation' },
  { id: createCardId('hazard', 'death-zone', 3), name: 'Altitude Sickness', type: 'hazard', effect: 'fall', description: 'Oxygen deprivation' },
  { id: createCardId('hazard', 'death-zone', 4), name: 'Frostbite', type: 'hazard', effect: 'endTurn', description: 'Extreme cold takes toll' },
  { id: createCardId('hazard', 'death-zone', 5), name: 'Frostbite', type: 'hazard', effect: 'endTurn', description: 'Extreme cold takes toll' },
  { id: createCardId('hazard', 'death-zone', 6), name: 'Frostbite', type: 'hazard', effect: 'endTurn', description: 'Extreme cold takes toll' },
  { id: createCardId('hazard', 'death-zone', 7), name: 'Storm', type: 'hazard', effect: 'bust', description: 'Deadly weather hits' },
  { id: createCardId('hazard', 'death-zone', 8), name: 'Storm', type: 'hazard', effect: 'bust', description: 'Deadly weather hits' },
  
  // Special Cards (Rare)
  { id: createCardId('special', 'death-zone', 1), name: 'Summit Shield', type: 'special', effect: 'safeClimb', description: 'Final protection' },
];

// Zone to deck mapping
export const ZONE_DECKS = {
  BASE_CAMP: BASE_CAMP_DECK,
  ICEFALL: ICEFALL_DECK,
  WESTERN_CWM: WESTERN_CWM_DECK,
  LHOTSE_FACE: LHOTSE_FACE_DECK,
  DEATH_ZONE: DEATH_ZONE_DECK
} as const;

// Helper function to get deck for a specific elevation
export const getDeckForElevation = (elevation: number): ClimbCard[] => {
  if (elevation >= 17500 && elevation < 20000) return BASE_CAMP_DECK;
  if (elevation >= 20000 && elevation < 22000) return ICEFALL_DECK;
  if (elevation >= 22000 && elevation < 24000) return WESTERN_CWM_DECK;
  if (elevation >= 24000 && elevation < 26000) return LHOTSE_FACE_DECK;
  if (elevation >= 26000 && elevation <= 29000) return DEATH_ZONE_DECK;
  
  return BASE_CAMP_DECK; // Default fallback
}; 