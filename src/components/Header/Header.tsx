import { memo } from 'react';
import type { GameStatus } from '../../hooks/useDailyGame';

interface Props {
  dayNumber: number;
  streak: number;
  gameStatus: GameStatus;
}

export const Header = memo(function Header({ dayNumber, streak, gameStatus }: Props) {
  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__brand">
          <span className="header__logo">🃏</span>
          <h1 className="header__title">Find The Card</h1>
        </div>
        <div className="header__meta">
          <span className="header__badge">Day #{dayNumber}</span>
          {streak > 0 && (
            <span className="header__badge header__badge--streak">
              🔥 {streak}
            </span>
          )}
          {gameStatus === 'won' && (
            <span className="header__badge header__badge--won">✓ Solved</span>
          )}
          {gameStatus === 'lost' && (
            <span className="header__badge header__badge--lost">✗ Failed</span>
          )}
        </div>
      </div>
    </header>
  );
});
