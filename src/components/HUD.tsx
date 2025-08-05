import React from 'react';
import { motion } from 'framer-motion';
import { useGameStore, Player } from '../store/gameStore';

interface HUDProps {
  onDrawCard: () => void;
  onEndTurn: () => void;
  onUseSummitShield: () => void;
}

export const HUD: React.FC<HUDProps> = ({ onDrawCard, onEndTurn, onUseSummitShield }) => {
  const {
    players,
    currentPlayerIndex,
    round,
    isTurnActive,
    currentTurnCards,
    winner
  } = useGameStore();

  const currentPlayer = players[currentPlayerIndex];

  if (!currentPlayer) return null;

  const getZoneForElevation = (elevation: number) => {
    if (elevation >= 17500 && elevation < 20000) return 'Base Camp';
    if (elevation >= 20000 && elevation < 22000) return 'Icefall';
    if (elevation >= 22000 && elevation < 24000) return 'Western Cwm';
    if (elevation >= 24000 && elevation < 26000) return 'Lhotse Face';
    if (elevation >= 26000 && elevation <= 29000) return 'Death Zone';
    return 'Base Camp';
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-black via-gray-900 to-transparent p-4 z-50">
      <div className="max-w-4xl mx-auto">
        {/* Game Status */}
        <div className="flex justify-between items-center mb-4">
          <div className="text-white">
            <div className="text-sm opacity-75">Round {round}</div>
            <div className="text-lg font-bold">
              {winner ? 'Game Over!' : `${currentPlayer.name}'s Turn`}
            </div>
          </div>
          
          {winner && (
            <motion.div
              className="bg-yellow-500 text-black px-4 py-2 rounded-lg font-bold"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              🏆 {winner.name} wins!
            </motion.div>
          )}
        </div>

        {/* Player Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          {players.map((player, index) => (
            <motion.div
              key={player.id}
              className={`bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-3 border ${
                index === currentPlayerIndex ? 'border-yellow-400' : 'border-gray-600'
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="font-bold text-white">{player.name}</div>
                {index === currentPlayerIndex && (
                  <motion.div
                    className="w-3 h-3 bg-yellow-400 rounded-full"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                )}
              </div>
              
              <div className="text-sm text-gray-300 space-y-1">
                <div>Current: {player.currentElevation.toLocaleString()} ft</div>
                <div>Banked: {player.bankedElevation.toLocaleString()} ft</div>
                <div>Zone: {getZoneForElevation(player.currentElevation)}</div>
                {player.summitShield && (
                  <div className="text-blue-400 flex items-center">
                    <span className="mr-1">🛡️</span> Summit Shield
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action Buttons */}
        {!winner && isTurnActive && (
          <div className="flex flex-wrap gap-3 justify-center">
            <motion.button
              onClick={onDrawCard}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-bold flex items-center space-x-2 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>🎴</span>
              <span>Draw Card</span>
            </motion.button>

            <motion.button
              onClick={onEndTurn}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold flex items-center space-x-2 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>⏹️</span>
              <span>End Turn</span>
            </motion.button>

            {currentPlayer.summitShield && (
              <motion.button
                onClick={onUseSummitShield}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-bold flex items-center space-x-2 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>🛡️</span>
                <span>Use Summit Shield</span>
              </motion.button>
            )}
          </div>
        )}

        {/* Turn Cards Display */}
        {currentTurnCards.length > 0 && (
          <motion.div
            className="mt-4 bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="text-white font-bold mb-2">Cards This Turn:</div>
            <div className="flex flex-wrap gap-2">
              {currentTurnCards.map((card, index) => (
                <motion.div
                  key={`${card.id}-${index}`}
                  className="bg-white bg-opacity-20 rounded px-2 py-1 text-xs text-white"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {card.name}
                  {card.type === 'progress' && ` (+${card.value}ft)`}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Turn Start Button */}
        {!winner && !isTurnActive && (
          <div className="flex justify-center mt-4">
            <motion.button
              onClick={() => useGameStore.getState().startTurn()}
              className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-4 rounded-lg font-bold text-lg flex items-center space-x-2 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>🚀</span>
              <span>Start Turn</span>
            </motion.button>
          </div>
        )}
      </div>
    </div>
  );
}; 