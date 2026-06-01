import { memo } from 'react';
import { GRID_COLS, GRID_ROWS, TOTAL_TILES } from '../../utils/revealLogic';
import type { GameStatus } from '../../hooks/useDailyGame';

interface Props {
  imageUrl: string;
  revealedTiles: number[];
  cardName: string;
  gameStatus: GameStatus;
}

export const ImageReveal = memo(function ImageReveal({
  imageUrl,
  revealedTiles,
  cardName,
  gameStatus,
}: Props) {
  const revealedSet = new Set(revealedTiles);
  const showFull = gameStatus !== 'playing';

  return (
    <div className="image-reveal">
      {/* TODO: Replace placeholder artwork with Riot CDN card images */}
      <img
        src={imageUrl}
        alt={showFull ? cardName : 'Hidden card artwork'}
        loading="lazy"
        className="image-reveal__img"
      />

      {/* Overlay grid — hidden once the game ends */}
      {!showFull && (
        <div
          className="image-reveal__overlay"
          style={{
            gridTemplateColumns: `repeat(${GRID_COLS}, 1fr)`,
            gridTemplateRows: `repeat(${GRID_ROWS}, 1fr)`,
          }}
          aria-hidden="true"
        >
          {Array.from({ length: TOTAL_TILES }, (_, i) => (
            <div
              key={i}
              className={`image-reveal__tile${revealedSet.has(i) ? ' image-reveal__tile--revealed' : ''}`}
            />
          ))}
        </div>
      )}
    </div>
  );
});
