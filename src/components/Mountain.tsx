import React from 'react';
import { motion } from 'framer-motion';
import { ZONES, CHECKPOINTS } from '../store/gameStore';
import { Player } from '../store/gameStore';

interface MountainProps {
  players: Player[];
  currentPlayerIndex: number;
}

const getZoneForElevation = (elevation: number) => {
  if (elevation >= 17500 && elevation < 20000) return ZONES.BASE_CAMP;
  if (elevation >= 20000 && elevation < 22000) return ZONES.ICEFALL;
  if (elevation >= 22000 && elevation < 24000) return ZONES.WESTERN_CWM;
  if (elevation >= 24000 && elevation < 26000) return ZONES.LHOTSE_FACE;
  if (elevation >= 26000 && elevation <= 29000) return ZONES.DEATH_ZONE;
  return ZONES.BASE_CAMP;
};

const getElevationPercentage = (elevation: number): number => {
  const minElevation = 17500;
  const maxElevation = 29000;
  return ((elevation - minElevation) / (maxElevation - minElevation)) * 100;
};

const getCheckpointPositions = () => {
  return [
    { name: 'Base Camp', elevation: CHECKPOINTS.BASE_CAMP, percentage: 0 },
    { name: 'Camp 1', elevation: CHECKPOINTS.CAMP_1, percentage: 21.7 },
    { name: 'Camp 2', elevation: CHECKPOINTS.CAMP_2, percentage: 43.5 },
    { name: 'Camp 3', elevation: CHECKPOINTS.CAMP_3, percentage: 65.2 },
    { name: 'Camp 4', elevation: CHECKPOINTS.CAMP_4, percentage: 86.9 },
    { name: 'Summit', elevation: 29000, percentage: 100 }
  ];
};

export const Mountain: React.FC<MountainProps> = ({ players, currentPlayerIndex }) => {
  const checkpointPositions = getCheckpointPositions();

  return (
    <div className="relative w-full h-96 bg-gradient-to-b from-sky-400 via-blue-500 to-indigo-900 rounded-lg overflow-hidden">
      {/* Background Mountains */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-800 to-gray-600 transform skew-y-3"></div>
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-gray-700 to-gray-500 transform skew-y-6"></div>
      </div>

      {/* Zone Layers */}
      <div className="absolute inset-0">
        {Object.values(ZONES).map((zone, index) => (
          <motion.div
            key={zone.name}
            className="absolute left-0 right-0"
            style={{
              bottom: `${(index / 4) * 100}%`,
              height: '25%',
              background: `linear-gradient(to top, ${zone.color}40, ${zone.color}20)`,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="absolute top-2 left-2 text-xs font-bold text-white bg-black bg-opacity-50 px-2 py-1 rounded">
              {zone.name}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Checkpoint Markers */}
      {checkpointPositions.map((checkpoint, index) => (
        <motion.div
          key={checkpoint.name}
          className="absolute left-4 transform -translate-x-1/2"
          style={{ bottom: `${checkpoint.percentage}%` }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 + 0.5 }}
        >
          <div className="w-4 h-4 bg-yellow-400 border-2 border-yellow-600 rounded-full shadow-lg"></div>
          <div className="absolute top-6 left-1/2 transform -translate-x-1/2 text-xs font-bold text-white bg-black bg-opacity-50 px-2 py-1 rounded whitespace-nowrap">
            {checkpoint.name}
          </div>
        </motion.div>
      ))}

      {/* Climbing Trail */}
      <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 10 }}>
        <path
          d="M 50 350 Q 100 300 150 250 Q 200 200 250 150 Q 300 100 350 50"
          stroke="#8B4513"
          strokeWidth="4"
          fill="none"
          strokeDasharray="10,5"
        />
      </svg>

      {/* Player Markers */}
      {players.map((player, index) => {
        const elevationPercentage = getElevationPercentage(player.currentElevation);
        const isCurrentPlayer = index === currentPlayerIndex;
        const zone = getZoneForElevation(player.currentElevation);

        return (
          <motion.div
            key={player.id}
            className={`absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full border-2 shadow-lg ${
              isCurrentPlayer ? 'border-yellow-400 bg-yellow-300' : 'border-white bg-blue-400'
            }`}
            style={{ bottom: `${elevationPercentage}%` }}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.2 + 1 }}
            whileHover={{ scale: 1.2 }}
          >
            {/* Player Avatar */}
            <div className="w-full h-full flex items-center justify-center text-sm font-bold text-gray-800">
              {player.name.charAt(0).toUpperCase()}
            </div>

            {/* Player Info Tooltip */}
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-black bg-opacity-80 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
              <div className="font-bold">{player.name}</div>
              <div>{player.currentElevation.toLocaleString()} ft</div>
              <div className="text-yellow-300">{zone.name}</div>
            </div>

            {/* Summit Shield Indicator */}
            {player.summitShield && (
              <motion.div
                className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full border border-white flex items-center justify-center"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span className="text-xs">🛡️</span>
              </motion.div>
            )}
          </motion.div>
        );
      })}

      {/* Summit Indicator */}
      <motion.div
        className="absolute top-4 left-1/2 transform -translate-x-1/2 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
      >
        <div className="text-2xl">🏔️</div>
        <div className="text-sm font-bold text-white bg-black bg-opacity-50 px-2 py-1 rounded">
          Summit (29,000 ft)
        </div>
      </motion.div>

      {/* Animated Snow Effect */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full opacity-70"
            style={{
              left: `${Math.random() * 100}%`,
              top: '-10px'
            }}
            animate={{
              y: [0, 400],
              x: [0, Math.random() * 100 - 50],
              opacity: [0.7, 0]
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>
    </div>
  );
}; 