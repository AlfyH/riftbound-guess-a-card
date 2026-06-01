import { memo } from 'react';

interface Props {
  query: string;
  onQueryChange: (value: string) => void;
  onFocus?: () => void;
}

export const SearchBar = memo(function SearchBar({ query, onQueryChange, onFocus }: Props) {
  return (
    <div className="search-bar">
      <span className="search-bar__icon" aria-hidden="true">🔍</span>
      <input
        className="search-bar__input"
        type="search"
        placeholder="Search for a card to guess…"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        onFocus={onFocus}
        autoComplete="off"
        spellCheck={false}
        aria-label="Search cards"
      />
      {query && (
        <button
          className="search-bar__clear"
          onClick={() => onQueryChange('')}
          aria-label="Clear search"
          type="button"
        >
          ✕
        </button>
      )}
    </div>
  );
});

