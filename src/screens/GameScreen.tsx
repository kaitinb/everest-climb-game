import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import { Mountain } from '../components/Mountain';
import { HUD } from '../components/HUD';
import { Card } from '../components/Card';
import { ClimbCard } from '../data/cardTypes';
import { getDeckForElevation } from '../data/deckConfigs';
import { shuffleDeck } from '../utils/shuffleDeck';
import { bustDetection } from '../utils/bustDetection';

export const GameScreen: React.FC = () => {
  const {
    players,
    currentPlayerIndex,
    isGameActive,
    isTurnActive,
    currentTurnCards,
    currentDeck,
    discardPile,
    startGame,
    drawCard: storeDrawCard,
    endTurn: storeEndTurn,
    useSummitShield: storeUseSummitShield,
    winner
  } = useGameStore();

  const [drawnCard, setDrawnCard] = useState<ClimbCard | null>(null);
  const [isCardFlipping, setIsCardFlipping] = useState(false);
  const [showBustMessage, setShowBustMessage] = useState(false);
  const [bustReason, setBustReason] = useState('');

  // Initialize game if not already started
  useEffect(() => {
    if (!isGameActive && players.length === 0) {
      startGame(['Player 1', 'Player 2', 'Player 3', 'Player 4']);
    }
  }, [isGameActive, players.length, startGame]);

  // Initialize deck when turn starts
  useEffect(() => {
    if (isTurnActive && currentDeck.length === 0) {
      const currentPlayer = players[currentPlayerIndex];
      if (currentPlayer) {
        const zoneDeck = getDeckForElevation(currentPlayer.currentElevation);
        const shuffledDeck = shuffleDeck([...zoneDeck]);
        useGameStore.setState({ currentDeck: shuffledDeck });
      }
    }
  }, [isTurnActive, currentDeck.length, currentPlayerIndex, players]);

  const handleDrawCard = async () => {
    if (!isTurnActive || isCardFlipping) return;

    setIsCardFlipping(true);
    
    // Draw card from store
    storeDrawCard();
    
    // Get the latest state after drawing
    const latestState = useGameStore.getState();
    const latestCard = latestState.currentTurnCards[latestState.currentTurnCards.length - 1];
    
    if (latestCard) {
      setDrawnCard(latestCard);
      
      // Check for bust conditions
      const bustResult = bustDetection(latestState.currentTurnCards);
      
      if (bustResult.isBust) {
        setBustReason(bustResult.reason);
        setShowBustMessage(true);
        
        // Auto-end turn after bust
        setTimeout(() => {
          handleEndTurn();
          setShowBustMessage(false);
          setBustReason('');
        }, 3000);
      }
    }
    
    // Reset card flipping state
    setTimeout(() => {
      setIsCardFlipping(false);
      setDrawnCard(null);
    }, 2000);
  };

  const handleEndTurn = () => {
    if (!isTurnActive) return;
    
    // Check for automatic checkpoint banking
    const currentPlayer = players[currentPlayerIndex];
    if (currentPlayer) {
      const checkpoints = [17500, 20000, 22000, 24000, 26000];
      const reachedCheckpoint = checkpoints.find(cp => 
        currentPlayer.currentElevation >= cp && currentPlayer.bankedElevation < cp
      );
      
      if (reachedCheckpoint) {
        // Auto-bank at checkpoint
        const updatedPlayers = players.map((player, index) => 
          index === currentPlayerIndex 
            ? { ...player, bankedElevation: reachedCheckpoint }
            : player
        );
        useGameStore.setState({ players: updatedPlayers });
      }
    }
    
    storeEndTurn();
  };

  const handleUseSummitShield = () => {
    storeUseSummitShield();
  };

  if (!isGameActive) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-sky-400 to-blue-900 flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-4xl font-bold mb-4">🏔️ Everest Climb Game</h1>
          <p className="text-xl">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-400 via-blue-500 to-indigo-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 p-4">
        {/* Header */}
        <div className="text-center text-white mb-4">
          <h1 className="text-3xl font-bold">🏔️ Everest Climb Game</h1>
          <p className="text-lg opacity-75">First to 29,000 ft wins!</p>
        </div>

        {/* Mountain View */}
        <div className="mb-4">
          <Mountain players={players} currentPlayerIndex={currentPlayerIndex} />
        </div>

        {/* Drawn Card Display */}
        <AnimatePresence>
          {drawnCard && (
            <motion.div
              className="fixed inset-0 flex items-center justify-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="bg-black bg-opacity-50 absolute inset-0"></div>
              <motion.div
                initial={{ scale: 0, rotateY: 0 }}
                animate={{ scale: 1, rotateY: 360 }}
                exit={{ scale: 0, rotateY: 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                <Card card={drawnCard} isFlipped={true} />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bust Message */}
        <AnimatePresence>
          {showBustMessage && (
            <motion.div
              className="fixed inset-0 flex items-center justify-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="bg-black bg-opacity-50 absolute inset-0"></div>
              <motion.div
                className="bg-red-600 text-white p-8 rounded-lg text-center max-w-md mx-4"
                initial={{ scale: 0, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0, y: 50 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <div className="text-4xl mb-4">💥</div>
                <div className="text-2xl font-bold mb-2">BUST!</div>
                <div className="text-lg">{bustReason}</div>
                <div className="text-sm mt-2">Falling back to zone start...</div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Current Turn Cards */}
        {currentTurnCards.length > 0 && (
          <div className="mb-4">
            <div className="text-white text-center mb-2 font-bold">Cards This Turn:</div>
            <div className="flex justify-center gap-2 flex-wrap">
              {currentTurnCards.map((card, index) => (
                <motion.div
                  key={`${card.id}-${index}`}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card card={card} isFlipped={true} />
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* HUD */}
      <HUD
        onDrawCard={handleDrawCard}
        onEndTurn={handleEndTurn}
        onUseSummitShield={handleUseSummitShield}
      />
    </div>
  );
}; 