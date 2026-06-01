import { memo } from 'react';
import type { Card } from '../../types/card';

interface Props {
  card: Card;
  isGuessed: boolean;
  onSelect: (card: Card) => void;
}

const RUNE_COLORS: Record<string, string> = {
  fire: '#e25c2a',
  ice: '#5bc4e0',
  storm: '#9b6ee0',
  nature: '#4caf50',
  shadow: '#7c4daa',
  steel: '#8a9bb0',
  water: '#2196f3',
  light: '#f5c842',
};

export const CardTile = memo(function CardTile({ card, isGuessed, onSelect }: Props) {
  return (
    <button
      className={`card-tile${isGuessed ? ' card-tile--guessed' : ''}`}
      onClick={() => !isGuessed && onSelect(card)}
      disabled={isGuessed}
      type="button"
      aria-label={`Guess ${card.name}${isGuessed ? ' (already guessed)' : ''}`}
    >
      {/* TODO: Replace placeholder image with Riot card thumbnail */}
      <img
        src={card.imageUrl}
        alt={card.name}
        loading="lazy"
        className="card-tile__img"
      />
      <div className="card-tile__info">
        <span className="card-tile__name">{card.name}</span>
        <div className="card-tile__meta">
          <span className="card-tile__type">{card.type}</span>
          <span className="card-tile__cost">{card.cost}✦</span>
        </div>
        <div className="card-tile__runes">
          {card.runes.map((rune) => (
            <span
              key={rune}
              className="card-tile__rune"
              style={{ backgroundColor: RUNE_COLORS[rune] ?? '#555' }}
            >
              {rune}
            </span>
          ))}
        </div>
      </div>
      {isGuessed && <div className="card-tile__overlay" aria-hidden="true">✓</div>}
    </button>
  );
});
