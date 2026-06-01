import { memo } from 'react';
import type { Card } from '../../types/card';
import { CardTile } from '../CardTile/CardTile';

interface Props {
  cards: Card[];
  guessedIds: Set<string>;
  onSelect: (card: Card) => void;
}

export const CardGrid = memo(function CardGrid({ cards, guessedIds, onSelect }: Props) {
  if (cards.length === 0) {
    return <p className="card-grid__empty">No cards match your search.</p>;
  }

  return (
    <div className="card-grid" role="list" aria-label="Card selection grid">
      {cards.map((card) => (
        <CardTile
          key={card.id}
          card={card}
          isGuessed={guessedIds.has(card.id)}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
});
