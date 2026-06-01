// TODO: Replace with official Riftbound card type definitions once Riot API is available.

export interface Card {
  id: string;
  name: string;
  /** Full-resolution card artwork URL. TODO: Replace with Riot CDN paths. */
  imageUrl: string;
  cost: number;
  /** Rune affinities e.g. ["fire"], ["ice", "storm"] */
  runes: string[];
  /** Card category e.g. "Creature", "Spell", "Structure" */
  type: string;
}
