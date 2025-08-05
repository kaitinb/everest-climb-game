


export function shuffle<T>(deck: T[]): T[] {
  const array = [...deck]; // Create a copy to avoid mutating the original deck
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}