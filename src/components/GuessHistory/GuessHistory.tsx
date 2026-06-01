import { memo } from 'react';
import type { Card } from '../../types/card';

interface Props {
  guesses: Card[];
  correctId: string;
}

export const GuessHistory = memo(function GuessHistory({ guesses, correctId }: Props) {
  return (
    <div className="guess-history" aria-label="Guess history">
      <h2 className="guess-history__title">Guesses</h2>
      <ul className="guess-history__list">
        {guesses.map((card, index) => {
          const isCorrect = card.id === correctId;
          return (
            <li
              key={`${card.id}-${index}`}
              className={`guess-history__item${isCorrect ? ' guess-history__item--correct' : ' guess-history__item--wrong'}`}
            >
              <span className="guess-history__icon" aria-hidden="true">
                {isCorrect ? '✅' : '❌'}
              </span>
              <span className="guess-history__name">{card.name}</span>
              <span className="guess-history__detail">
                {card.type} · {card.cost}✦ · {card.runes.join(', ')}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
});
