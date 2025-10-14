'use client';

import { useMemo } from 'react';
import type { Restaurant } from '../../lib/data/restaurants';

type FilterBarProps = {
  restaurants: Restaurant[];
  activeCuisine: string;
  onCuisineChange: (value: string) => void;
  activePrice: string;
  onPriceChange: (value: string) => void;
  searchTerm: string;
  onSearchTermChange: (value: string) => void;
};

const baseFilters = [
  { id: 'All cuisines', label: 'All experiences' },
  { id: 'Michelin Star', label: 'Chef-driven' },
  { id: 'Rooftop', label: 'Rooftop vibes' },
  { id: 'Live Music', label: 'Live music' },
  { id: 'Family Friendly', label: 'Family friendly' }
];

export function FilterBar({
  restaurants,
  activeCuisine,
  onCuisineChange,
  activePrice,
  onPriceChange,
  searchTerm,
  onSearchTermChange
}: FilterBarProps) {
  const cuisines = useMemo(() => {
    const set = new Set(restaurants.map((restaurant) => restaurant.cuisine));
    return ['All cuisines', ...Array.from(set)];
  }, [restaurants]);

  const prices = ['Any price', '$', '$$', '$$$', '$$$$'];

  return (
    <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
      <div className="filters" role="group" aria-label="Restaurant filters">
        {baseFilters.map((filter) => (
          <button
            key={filter.id}
            className={`filter-btn ${activeCuisine === filter.id ? 'active' : ''}`}
            onClick={() => onCuisineChange(filter.id)}
            type="button"
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="inline-grid two-columns" style={{ marginTop: '1.5rem', gap: '1rem' }}>
        <div className="field">
          <label htmlFor="cuisine-select">Cuisine</label>
          <select
            id="cuisine-select"
            value={activeCuisine}
            onChange={(event) => onCuisineChange(event.target.value)}
          >
            {cuisines.map((cuisine) => (
              <option key={cuisine} value={cuisine}>
                {cuisine}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="price-select">Investment per guest</label>
          <select
            id="price-select"
            value={activePrice}
            onChange={(event) => onPriceChange(event.target.value)}
          >
            {prices.map((price) => (
              <option key={price} value={price}>
                {price}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="field" style={{ marginTop: '1rem' }}>
        <label htmlFor="search">Neighborhood or vibe</label>
        <input
          id="search"
          type="search"
          placeholder="Search by neighborhood, tag, or name"
          value={searchTerm}
          onChange={(event) => onSearchTermChange(event.target.value)}
        />
      </div>
    </div>
  );
}
