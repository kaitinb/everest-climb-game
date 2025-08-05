

import { ClimbCard } from '../data/cardTypes';

/**
 * Draws a card from the top of the deck.
 * If the deck is empty, it reshuffles the discard pile into a new deck.
 *
 * @param deck - Array of remaining cards.
 * @param discardPile - Array of discarded cards.
 * @returns An object with the drawn card and the updated deck and discard pile.
 */
export function drawCard(deck: ClimbCard[], discardPile: ClimbCard[]): {
  card: ClimbCard | null;
  updatedDeck: ClimbCard[];
  updatedDiscardPile: ClimbCard[];
} {
  let updatedDeck = [...deck];
  let updatedDiscardPile = [...discardPile];

  if (updatedDeck.length === 0 && updatedDiscardPile.length > 0) {
    // Reshuffle discard pile into a new deck
    updatedDeck = [...updatedDiscardPile];
    updatedDiscardPile = [];
    updatedDeck.sort(() => Math.random() - 0.5);
  }

  const card = updatedDeck.shift() || null;
  return {
    card,
    updatedDeck,
    updatedDiscardPile
  };
}