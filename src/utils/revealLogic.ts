import { shuffleWithSeed } from './seededRandom';

export const GRID_COLS = 6;
export const GRID_ROWS = 8;
export const TOTAL_TILES = GRID_COLS * GRID_ROWS; // 48
export const MAX_GUESSES = 6;

/** How many tiles to uncover after each wrong guess (8 per guess × 6 = 48). */
export const TILES_PER_GUESS = Math.floor(TOTAL_TILES / MAX_GUESSES);

/**
 * Returns the full reveal order (array of tile indices 0-47) for the given seed.
 * The same seed always produces the same order, ensuring every player sees
 * identical progressive reveals each day.
 */
export function generateRevealOrder(seed: number): number[] {
  const tiles = Array.from({ length: TOTAL_TILES }, (_, i) => i);
  return shuffleWithSeed(tiles, seed);
}

/**
 * Returns the slice of tile indices that should be visible after
 * `wrongGuessCount` incorrect guesses.
 */
export function getRevealedTiles(revealOrder: number[], wrongGuessCount: number): number[] {
  const count = wrongGuessCount * TILES_PER_GUESS;
  return revealOrder.slice(0, Math.min(count, TOTAL_TILES));
}
