'use client';

import { useMemo, useState } from 'react';
import { restaurants as restaurantData } from '../../lib/data/restaurants';
import { BookingForm } from './BookingForm';
import { RestaurantList } from './RestaurantList';
import { FilterBar } from './FilterBar';
import { ExperienceInsights } from './ExperienceInsights';

const curatedCopy = [
  'Chef tasting suites',
  'Anniversary experiences',
  'Sunset terraces',
  'Sommelier pairings'
];

export function BookingExperience() {
  const [selectedRestaurantId, setSelectedRestaurantId] = useState<string | undefined>(
    restaurantData[0]?.id
  );
  const [activeCuisine, setActiveCuisine] = useState('All cuisines');
  const [activePrice, setActivePrice] = useState('Any price');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRestaurants = useMemo(() => {
    return restaurantData.filter((restaurant) => {
      const matchesCuisine =
        activeCuisine === 'All cuisines' || activeCuisine === 'All experiences'
          ? true
          : restaurant.cuisine === activeCuisine || restaurant.tags.includes(activeCuisine);

      const matchesPrice = activePrice === 'Any price' ? true : restaurant.priceRange === activePrice;

      const matchesSearch = searchTerm
        ? [
            restaurant.name,
            restaurant.location,
            restaurant.cuisine,
            restaurant.tags.join(' ')
          ]
            .join(' ')
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
        : true;

      return matchesCuisine && matchesPrice && matchesSearch;
    });
  }, [activeCuisine, activePrice, searchTerm]);

  const heroHighlights = filteredRestaurants.slice(0, 2);

  return (
    <main>
      <section className="section" style={{ paddingTop: '6rem' }}>
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="tag">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h6.75a1.125 1.125 0 001.125-1.125m-9 0V5.625m0 12.75V5.625m0 0A1.125 1.125 0 013.375 4.5h6.75a1.125 1.125 0 011.125 1.125m-9 0h9m0 0v12.75m0-12.75h9.75c.621 0 1.125.504 1.125 1.125v12.75A1.125 1.125 0 0120.75 19.5h-9.75" />
              </svg>
              TableTime concierge
            </div>
            <h1 className="hero-title">
              Book <span className="gradient-text">remarkable</span> restaurants in seconds
            </h1>
            <p className="hero-description">
              Reserve signature tables at the city’s most coveted dining rooms. Access chef-driven
              menus, private terraces, and sommelier-led pairings curated for celebrations.
            </p>
            <div className="grid" style={{ gap: '1rem' }}>
              {curatedCopy.map((item) => (
                <div key={item} className="badge-outline">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <BookingForm
              restaurants={restaurantData}
              selectedRestaurantId={selectedRestaurantId}
              onRestaurantChange={setSelectedRestaurantId}
            />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="collection-title">
        <div className="container">
          <h2 id="collection-title" className="section-title">
            Our spotlight collection
          </h2>
          <p className="section-description">
            Explore handpicked restaurants holding seats for TableTime guests. Filter by cuisine,
            vibe, or budget to find the perfect fit.
          </p>

          <FilterBar
            restaurants={restaurantData}
            activeCuisine={activeCuisine}
            onCuisineChange={(value) => {
              setActiveCuisine(value);
            }}
            activePrice={activePrice}
            onPriceChange={setActivePrice}
            searchTerm={searchTerm}
            onSearchTermChange={setSearchTerm}
          />

          <RestaurantList
            restaurants={filteredRestaurants}
            onSelect={setSelectedRestaurantId}
            selectedRestaurantId={selectedRestaurantId}
          />
        </div>
      </section>

      <section className="section" aria-labelledby="availability-title">
        <div className="container">
          <div className="glass-card" style={{ padding: '2.5rem' }}>
            <div className="inline-grid two-columns" style={{ alignItems: 'center', gap: '2rem' }}>
              <div>
                <div className="badge-outline">Availability snapshot</div>
                <h2 id="availability-title" className="section-title">
                  Tonight's prime tables
                </h2>
                <p className="section-description">
                  Secure highly requested seating times from our partners. Tap a slot to populate your
                  reservation instantly.
                </p>
              </div>
              <div className="availability-grid">
                {heroHighlights.flatMap((restaurant) =>
                  restaurant.timeSlots.slice(0, 3).map((slot) => (
                    <button
                      key={`${restaurant.id}-${slot}`}
                      className="time-slot"
                      type="button"
                      onClick={() => {
                        setSelectedRestaurantId(restaurant.id);
                      }}
                    >
                      <strong>{slot}</strong>
                      <div style={{ fontSize: '0.75rem', fontWeight: 400 }}>{restaurant.name}</div>
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ExperienceInsights restaurants={restaurantData} />

      <footer className="footer">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>© {new Date().getFullYear()} TableTime Concierge.</span>
          <span>
            Questions? Email <a href="mailto:hello@tabletime.app">hello@tabletime.app</a>
          </span>
        </div>
      </footer>
    </main>
  );
}
