import { create } from 'zustand';
import { ClimbCard } from '../data/cardTypes';

// Zone definitions
export const ZONES = {
  BASE_CAMP: { name: 'Base Camp', min: 17500, max: 20000, color: '#8B7355' },
  ICEFALL: { name: 'Icefall', min: 20000, max: 22000, color: '#87CEEB' },
  WESTERN_CWM: { name: 'Western Cwm', min: 22000, max: 24000, color: '#C0C0C0' },
  LHOTSE_FACE: { name: 'Lhotse Face', min: 24000, max: 26000, color: '#2F4F4F' },
  DEATH_ZONE: { name: 'Death Zone', min: 26000, max: 29000, color: '#4B0082' }
} as const;

// Checkpoint definitions
export const CHECKPOINTS = {
  BASE_CAMP: 17500,
  CAMP_1: 20000,
  CAMP_2: 22000,
  CAMP_3: 24000,
  CAMP_4: 26000
} as const;

export interface Player {
  id: string;
  name: string;
  currentElevation: number;
  bankedElevation: number;
  summitShield: boolean; // renamed from safeClimb
  isActive: boolean;
  turnStartElevation: number;
  cardsDrawnThisTurn: ClimbCard[];
}

export interface GameState {
  // Players
  players: Player[];
  currentPlayerIndex: number;
  
  // Game state
  isGameActive: boolean;
  round: number;
  winner: Player | null;
  
  // Decks
  currentDeck: ClimbCard[];
  discardPile: ClimbCard[];
  
  // Turn state
  isTurnActive: boolean;
  currentTurnCards: ClimbCard[];
  
  // Actions
  startGame: (playerNames: string[]) => void;
  startTurn: () => void;
  drawCard: () => void;
  endTurn: () => void;
  useSummitShield: () => void;
  resetGame: () => void;
}

const getZoneStartElevation = (elevation: number): number => {
  if (elevation >= 17500 && elevation < 20000) return 17500;
  if (elevation >= 20000 && elevation < 22000) return 20000;
  if (elevation >= 22000 && elevation < 24000) return 22000;
  if (elevation >= 24000 && elevation < 26000) return 24000;
  if (elevation >= 26000 && elevation <= 29000) return 26000;
  return 17500;
};

const createInitialPlayer = (id: string, name: string): Player => ({
  id,
  name,
  currentElevation: CHECKPOINTS.BASE_CAMP,
  bankedElevation: CHECKPOINTS.BASE_CAMP,
  summitShield: true,
  isActive: true,
  turnStartElevation: CHECKPOINTS.BASE_CAMP,
  cardsDrawnThisTurn: []
});

export const useGameStore = create<GameState>((set, get) => ({
  // Initial state
  players: [],
  currentPlayerIndex: 0,
  isGameActive: false,
  round: 1,
  winner: null,
  currentDeck: [],
  discardPile: [],
  isTurnActive: false,
  currentTurnCards: [],

  // Actions
  startGame: (playerNames: string[]) => {
    const players = playerNames.map((name, index) => 
      createInitialPlayer(`player-${index}`, name)
    );
    
    set({
      players,
      currentPlayerIndex: 0,
      isGameActive: true,
      round: 1,
      winner: null,
      isTurnActive: false,
      currentTurnCards: [],
      currentDeck: [], // Will be populated based on current zone
      discardPile: []
    });
  },

  startTurn: () => {
    const { players, currentPlayerIndex } = get();
    const currentPlayer = players[currentPlayerIndex];
    
    if (!currentPlayer) return;

    // Update player state for new turn
    const updatedPlayers = players.map((player, index) => 
      index === currentPlayerIndex 
        ? { 
            ...player, 
            turnStartElevation: player.currentElevation,
            cardsDrawnThisTurn: [],
            isActive: true
          }
        : player
    );

    set({
      players: updatedPlayers,
      isTurnActive: true,
      currentTurnCards: []
    });
  },

  drawCard: () => {
    const { currentDeck, discardPile, currentTurnCards, players, currentPlayerIndex } = get();
    
    // Import drawCard function
    const { drawCard: drawCardUtil } = require('../utils/drawCard');
    
    const result = drawCardUtil(currentDeck, discardPile);
    
    if (!result.card) return; // No cards available
    
    const newCard = result.card;
    const updatedTurnCards = [...currentTurnCards, newCard];
    
    // Update player's current elevation based on card type
    const currentPlayer = players[currentPlayerIndex];
    let newElevation = currentPlayer.currentElevation;
    
    if (newCard.type === 'progress') {
      newElevation += newCard.value;
    }
    
    // Check for bust conditions
    const { bustDetection } = require('../utils/bustDetection');
    const bustResult = bustDetection(updatedTurnCards);
    
    // If bust occurs, reset player to zone start
    if (bustResult.isBust) {
      const zoneStart = getZoneStartElevation(currentPlayer.currentElevation);
      newElevation = zoneStart;
    }
    
    // Update player state
    const updatedPlayers = players.map((player, index) => 
      index === currentPlayerIndex 
        ? { 
            ...player, 
            currentElevation: newElevation,
            cardsDrawnThisTurn: [...player.cardsDrawnThisTurn, newCard]
          }
        : player
    );

    set({
      currentDeck: result.updatedDeck,
      discardPile: result.updatedDiscardPile,
      currentTurnCards: updatedTurnCards,
      players: updatedPlayers
    });
  },

  endTurn: () => {
    const { players, currentPlayerIndex } = get();
    const currentPlayer = players[currentPlayerIndex];
    
    if (!currentPlayer) return;

    // Bank the current elevation
    const updatedPlayers = players.map((player, index) => 
      index === currentPlayerIndex 
        ? { 
            ...player, 
            bankedElevation: player.currentElevation,
            isActive: false
          }
        : player
    );

    // Check for winner
    const winner = updatedPlayers.find(player => player.bankedElevation >= 29000);
    
    if (winner) {
      set({
        players: updatedPlayers,
        winner,
        isGameActive: false,
        isTurnActive: false
      });
      return;
    }

    // Move to next player
    const nextPlayerIndex = (currentPlayerIndex + 1) % updatedPlayers.length;
    const nextPlayer = updatedPlayers[nextPlayerIndex];
    
    // If we've gone through all players, increment round
    const newRound = nextPlayerIndex === 0 ? get().round + 1 : get().round;

    set({
      players: updatedPlayers,
      currentPlayerIndex: nextPlayerIndex,
      round: newRound,
      isTurnActive: false,
      currentTurnCards: []
    });
  },

  useSummitShield: () => {
    const { players, currentPlayerIndex } = get();
    const currentPlayer = players[currentPlayerIndex];
    
    if (!currentPlayer || !currentPlayer.summitShield) return;

    const updatedPlayers = players.map((player, index) => 
      index === currentPlayerIndex 
        ? { ...player, summitShield: false }
        : player
    );

    set({ players: updatedPlayers });
  },

  resetGame: () => {
    set({
      players: [],
      currentPlayerIndex: 0,
      isGameActive: false,
      round: 1,
      winner: null,
      currentDeck: [],
      discardPile: [],
      isTurnActive: false,
      currentTurnCards: []
    });
  }
})); 