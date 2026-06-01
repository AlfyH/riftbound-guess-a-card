import { useState, useEffect, useMemo, useCallback } from 'react';
import type { Card } from '../types/card';
import rawCards from '../data/cards.json';
import { getDayNumber, getDailySeed } from '../utils/dailySeed';
import { shuffleWithSeed } from '../utils/seededRandom';
import {
  generateRevealOrder,
  getRevealedTiles,
  MAX_GUESSES,
} from '../utils/revealLogic';

// TODO: Replace rawCards with live Riot API data once available.
const ALL_CARDS = rawCards as Card[];

export type GameStatus = 'playing' | 'won' | 'lost';

interface DailyProgress {
  completed: boolean;
  won: boolean;
  guesses: string[];
  revealedTiles: number[];
}

function storageKey(dayNumber: number): string {
  return `daily-${dayNumber}`;
}

function loadProgress(dayNumber: number): DailyProgress | null {
  try {
    const raw = localStorage.getItem(storageKey(dayNumber));
    if (!raw) return null;
    return JSON.parse(raw) as DailyProgress;
  } catch {
    return null;
  }
}

function saveProgress(dayNumber: number, progress: DailyProgress): void {
  try {
    localStorage.setItem(storageKey(dayNumber), JSON.stringify(progress));
  } catch {
    // localStorage unavailable (private mode / storage full) — continue silently
  }
}

/** Count consecutive past winning days for the streak, plus today if won. */
function computeStreak(dayNumber: number, todayProgress: DailyProgress | null): number {
  let streak = 0;
  // Count backwards from yesterday
  for (let d = dayNumber - 1; d >= 0; d--) {
    const p = loadProgress(d);
    if (p?.completed && p.won) {
      streak++;
    } else {
      break;
    }
  }
  if (todayProgress?.completed && todayProgress.won) {
    streak++;
  }
  return streak;
}

export interface DailyGameReturn {
  currentDailyCard: Card;
  guessesRemaining: number;
  revealedTiles: number[];
  guessHistory: Card[];
  gameStatus: GameStatus;
  streak: number;
  dayNumber: number;
  allCards: Card[];
  submitGuess: (card: Card) => void;
}

export function useDailyGame(): DailyGameReturn {
  const dayNumber = useMemo(() => getDayNumber(), []);
  const seed = useMemo(() => getDailySeed(dayNumber), [dayNumber]);

  // Deterministically pick today's card — same result for all users.
  const currentDailyCard = useMemo<Card>(() => {
    const shuffled = shuffleWithSeed(ALL_CARDS, seed);
    return shuffled[dayNumber % shuffled.length]!;
  }, [seed, dayNumber]);

  // Deterministic reveal order for the day's tiles.
  const revealOrder = useMemo(() => generateRevealOrder(seed), [seed]);

  const [guessHistory, setGuessHistory] = useState<Card[]>([]);
  const [gameStatus, setGameStatus] = useState<GameStatus>('playing');
  const [wrongGuessCount, setWrongGuessCount] = useState(0);
  const [streak, setStreak] = useState(0);

  // Hydrate state from localStorage on mount.
  useEffect(() => {
    const progress = loadProgress(dayNumber);
    if (!progress) return;

    const restoredGuesses = progress.guesses
      .map((id) => ALL_CARDS.find((c) => c.id === id))
      .filter((c): c is Card => c !== undefined);

    const restoredWrongCount = restoredGuesses.filter(
      (c) => c.id !== currentDailyCard.id,
    ).length;

    setGuessHistory(restoredGuesses);
    setWrongGuessCount(restoredWrongCount);

    if (progress.completed) {
      setGameStatus(progress.won ? 'won' : 'lost');
    }

    setStreak(computeStreak(dayNumber, progress));
  }, [dayNumber, currentDailyCard.id]);

  const revealedTiles = useMemo(
    () => getRevealedTiles(revealOrder, wrongGuessCount),
    [revealOrder, wrongGuessCount],
  );

  const guessesRemaining = MAX_GUESSES - guessHistory.length;

  const submitGuess = useCallback(
    (card: Card) => {
      if (gameStatus !== 'playing') return;
      if (guessHistory.some((g) => g.id === card.id)) return;

      const newHistory = [...guessHistory, card];
      const isCorrect = card.id === currentDailyCard.id;
      const newWrongCount = isCorrect ? wrongGuessCount : wrongGuessCount + 1;
      const newStatus: GameStatus =
        isCorrect ? 'won' : newHistory.length >= MAX_GUESSES ? 'lost' : 'playing';

      setGuessHistory(newHistory);
      if (!isCorrect) setWrongGuessCount(newWrongCount);
      setGameStatus(newStatus);

      const progress: DailyProgress = {
        completed: newStatus !== 'playing',
        won: isCorrect,
        guesses: newHistory.map((g) => g.id),
        revealedTiles: getRevealedTiles(revealOrder, newWrongCount),
      };
      saveProgress(dayNumber, progress);

      if (newStatus !== 'playing') {
        setStreak(computeStreak(dayNumber, progress));
      }
    },
    [gameStatus, guessHistory, currentDailyCard.id, wrongGuessCount, revealOrder, dayNumber],
  );

  return {
    currentDailyCard,
    guessesRemaining,
    revealedTiles,
    guessHistory,
    gameStatus,
    streak,
    dayNumber,
    allCards: ALL_CARDS,
    submitGuess,
  };
}
