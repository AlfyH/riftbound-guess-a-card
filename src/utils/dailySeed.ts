/**
 * The UTC date the game launched. Day 0 is this date.
 * TODO: Update LAUNCH_DATE to the official Riftbound release date.
 */
const LAUNCH_DATE_UTC = Date.UTC(2026, 5, 1); // 1 June 2026

/**
 * Returns how many UTC days have elapsed since LAUNCH_DATE.
 * All players calling this at the same moment get the same number.
 */
export function getDayNumber(): number {
  const now = Date.now();
  const diff = now - LAUNCH_DATE_UTC;
  return Math.max(0, Math.floor(diff / 86_400_000));
}

/**
 * Converts a day number into a stable 32-bit unsigned integer seed
 * using Knuth's multiplicative hashing.
 */
export function getDailySeed(dayNumber: number): number {
  let h = (dayNumber * 2_654_435_761) >>> 0;
  h ^= h >>> 16;
  h = Math.imul(h, 0x45d9f3b) >>> 0;
  h ^= h >>> 16;
  return h;
}
