

// progressTracker.ts

export interface PlayerProgress {
  elevation: number;
  zone: string;
  safeClimbUsed: boolean;
  checkpointReached: string | null;
}

export function initializeProgress(): PlayerProgress {
  return {
    elevation: 17500, // Starting at base camp
    zone: "Base Camp",
    safeClimbUsed: false,
    checkpointReached: null,
  };
}

export function updateProgress(
  currentProgress: PlayerProgress,
  feetGained: number,
  newZone?: string
): PlayerProgress {
  const updatedElevation = currentProgress.elevation + feetGained;

  return {
    ...currentProgress,
    elevation: updatedElevation,
    zone: newZone || currentProgress.zone,
  };
}

export function resetTurnProgress(
  progress: PlayerProgress,
  checkpointElevations: Record<string, number>
): PlayerProgress {
  if (progress.checkpointReached) {
    const resetElevation = checkpointElevations[progress.checkpointReached] || 17500;
    return {
      ...progress,
      elevation: resetElevation,
    };
  }
  return initializeProgress();
}

export function reachCheckpoint(
  progress: PlayerProgress,
  checkpoint: string
): PlayerProgress {
  return {
    ...progress,
    checkpointReached: checkpoint,
  };
}