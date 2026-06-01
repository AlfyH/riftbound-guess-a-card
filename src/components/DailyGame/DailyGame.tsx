import { useState, useMemo, useCallback, useEffect, memo } from 'react';
import type { DailyGameReturn } from '../../hooks/useDailyGame';
import { ImageReveal } from '../ImageReveal/ImageReveal';
import { SearchBar } from '../SearchBar/SearchBar';
import { CardGrid } from '../CardGrid/CardGrid';
import { GuessHistory } from '../GuessHistory/GuessHistory';
import type { Card } from '../../types/card';
import { MAX_GUESSES } from '../../utils/revealLogic';

interface Props {
  game: DailyGameReturn;
}

export const DailyGame = memo(function DailyGame({ game }: Props) {
  const {
    currentDailyCard,
    guessesRemaining,
    revealedTiles,
    guessHistory,
    gameStatus,
    allCards,
    submitGuess,
  } = game;

  const [searchQuery, setSearchQuery] = useState('');
  const [sheetOpen, setSheetOpen] = useState(false);

  const guessedIds = useMemo(
    () => new Set(guessHistory.map((c) => c.id)),
    [guessHistory],
  );

  const filteredCards = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return allCards;
    return allCards.filter((c) => c.name.toLowerCase().includes(q));
  }, [searchQuery, allCards]);

  const handleGuess = useCallback(
    (card: Card) => {
      if (guessedIds.has(card.id)) return;
      submitGuess(card);
      setSearchQuery('');
      setSheetOpen(false);
    },
    [guessedIds, submitGuess],
  );

  const handleSearchChange = useCallback((val: string) => {
    setSearchQuery(val);
    if (val) setSheetOpen(true);
  }, []);

  // Close sheet on Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && sheetOpen) setSheetOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sheetOpen]);

  const isPlaying = gameStatus === 'playing';
  const guessesUsed = MAX_GUESSES - guessesRemaining;

  return (
    <main className="daily-game">
      {/* -- Backdrop (closes sheet on tap outside) -- */}
      {sheetOpen && isPlaying && (
        <div
          className="bottom-sheet__backdrop"
          onClick={() => setSheetOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* -- Focal area: image + pips + history -- */}
      <div className={`daily-game__focal${isPlaying ? ' daily-game__focal--has-sheet' : ''}`}>
        {gameStatus === 'won' && (
          <div className="daily-game__banner daily-game__banner--won" role="alert">
            <p className="daily-game__banner-headline">You found it! 🎉</p>
            <p className="daily-game__banner-card">{currentDailyCard.name}</p>
            <p className="daily-game__banner-sub">
              Solved in {guessesUsed} guess{guessesUsed !== 1 ? 'es' : ''}
            </p>
          </div>
        )}

        {gameStatus === 'lost' && (
          <div className="daily-game__banner daily-game__banner--lost" role="alert">
            <p className="daily-game__banner-headline">Better luck tomorrow! 😔</p>
            <p className="daily-game__banner-card">{currentDailyCard.name}</p>
          </div>
        )}

        {/* Primary focus: card artwork */}
        <section className="daily-game__reveal" aria-label="Card artwork">
          <ImageReveal
            imageUrl={currentDailyCard.imageUrl}
            revealedTiles={revealedTiles}
            cardName={currentDailyCard.name}
            gameStatus={gameStatus}
          />
        </section>

        {/* Six pip dots showing guess outcomes */}
        <div className="daily-game__pips" aria-label="Guess progress" role="img">
          {Array.from({ length: MAX_GUESSES }, (_, i) => {
            const guess = guessHistory[i];
            const correct = guess?.id === currentDailyCard.id;
            return (
              <span
                key={i}
                className={`daily-game__pip${
                  !guess ? '' : correct ? ' daily-game__pip--correct' : ' daily-game__pip--wrong'
                }`}
              />
            );
          })}
        </div>

        {guessHistory.length > 0 && (
          <GuessHistory guesses={guessHistory} correctId={currentDailyCard.id} />
        )}
      </div>

      {/* -- Bottom sheet card picker (playing only) -- */}
      {isPlaying && (
        <div
          className={`bottom-sheet${sheetOpen ? ' bottom-sheet--open' : ''}`}
          role="region"
          aria-label="Guess a card"
        >
          {/* Drag handle — tap to toggle */}
          <button
            className="bottom-sheet__handle-wrap"
            type="button"
            onClick={() => setSheetOpen((o) => !o)}
            aria-expanded={sheetOpen}
            aria-label={sheetOpen ? 'Collapse card picker' : 'Expand card picker'}
          >
            <span className="bottom-sheet__handle" aria-hidden="true" />
          </button>

          {/* Search bar — always visible in peek state */}
          <div className="bottom-sheet__search-wrap">
            <SearchBar
              query={searchQuery}
              onQueryChange={handleSearchChange}
              onFocus={() => setSheetOpen(true)}
            />
          </div>

          {/* Scrollable card list */}
          <div
            id="sheet-cards"
            className="bottom-sheet__cards"
            aria-hidden={!sheetOpen}
          >
            <CardGrid
              cards={filteredCards}
              guessedIds={guessedIds}
              onSelect={handleGuess}
            />
          </div>
        </div>
      )}
    </main>
  );
});
