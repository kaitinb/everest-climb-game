


type Event = {
  name: string;
  effect: (player: Player) => void;
  zonesAffected?: string[];
};

type Player = {
  id: string;
  currentZone: string;
  currentElevation: number;
  turnEnded: boolean;
  debuffs?: string[];
};

// Sample event definitions
const mountainEvents: Event[] = [
  {
    name: "Blizzard",
    effect: (player: Player) => {
      player.turnEnded = true;
      player.debuffs = [...(player.debuffs || []), "visibility"];
    },
  },
  {
    name: "Avalanche",
    effect: (player: Player) => {
      player.currentElevation = Math.max(player.currentElevation - 500, 0);
    },
    zonesAffected: ["Death Zone", "Camp IV"],
  },
  {
    name: "Crevasse Slip",
    effect: (player: Player) => {
      player.currentElevation = Math.max(player.currentElevation - 300, 0);
    },
    zonesAffected: ["Camp II", "Camp III"],
  },
  {
    name: "Clear Sunny Day",
    effect: (_player: Player) => {
      // No effect
    },
  },
];

// Apply an event to all players
export function triggerEvent(players: Player[], round: number): Event {
  const eventIndex = round % mountainEvents.length;
  const event = mountainEvents[eventIndex];

  players.forEach((player) => {
    // If the event targets specific zones, check if player is in affected zone
    if (
      !event.zonesAffected ||
      event.zonesAffected.includes(player.currentZone)
    ) {
      event.effect(player);
    }
  });

  return event;
}