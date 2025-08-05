import { ClimbCard } from '../data/cardTypes';
import { shuffle } from './shuffle';

export function shuffleDeck(deck: ClimbCard[]): ClimbCard[] {
  return shuffle(deck);
} 