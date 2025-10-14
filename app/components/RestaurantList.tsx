import Image from 'next/image';
import type { Restaurant } from '../../lib/data/restaurants';

type RestaurantListProps = {
  restaurants: Restaurant[];
  onSelect: (id: string) => void;
  selectedRestaurantId?: string;
};

const formatRating = (rating: number, reviews: number) => `${rating.toFixed(1)} · ${reviews.toLocaleString()} reviews`;

export function RestaurantList({ restaurants, onSelect, selectedRestaurantId }: RestaurantListProps) {
  if (restaurants.length === 0) {
    return (
      <div className="glass-card" style={{ padding: '2rem', color: '#f8fafc' }}>
        <h3 style={{ marginTop: 0 }}>No matches yet</h3>
        <p style={{ color: 'rgba(226,232,240,0.75)' }}>
          Adjust your filters to explore more restaurants across the city.
        </p>
      </div>
    );
  }

  return (
    <div className="restaurant-grid">
      {restaurants.map((restaurant) => (
        <article
          key={restaurant.id}
          className="restaurant-card"
          aria-pressed={restaurant.id === selectedRestaurantId}
          onClick={() => onSelect(restaurant.id)}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              onSelect(restaurant.id);
            }
          }}
        >
          <div style={{ position: 'relative', width: '100%', height: '180px' }}>
            <Image
              src={restaurant.heroImage}
              alt={restaurant.name}
              fill
              style={{ objectFit: 'cover' }}
              sizes="(min-width: 900px) 33vw, 100vw"
            />
          </div>

          <div className="content">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{restaurant.name}</h3>
              <span className="pill">{restaurant.priceRange}</span>
            </div>
            <p style={{ margin: 0, color: 'rgba(226,232,240,0.75)' }}>{restaurant.headline}</p>
            <div className="meta">
              <span className="pill">{restaurant.cuisine}</span>
              <span className="pill">{restaurant.location}</span>
              <span className="pill">{formatRating(restaurant.rating, restaurant.reviewCount)}</span>
            </div>
            <div className="meta">
              {restaurant.tags.map((tag) => (
                <span key={tag} className="pill">
                  {tag}
                </span>
              ))}
            </div>
            <div className="meta" style={{ color: 'rgba(248,250,252,0.6)' }}>
              Next seating: {restaurant.timeSlots[0]}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
