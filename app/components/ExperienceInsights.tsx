import type { Restaurant } from '../../lib/data/restaurants';

type ExperienceInsightsProps = {
  restaurants: Restaurant[];
};

const insights = [
  {
    title: 'Prime seating guaranteed',
    description: 'We hold a dedicated block of peak-hour tables for TableTime guests every night.'
  },
  {
    title: 'Concierge follow-up',
    description: 'Expect a personal confirmation with recommendations within 15 minutes of booking.'
  },
  {
    title: 'Tailored celebrations',
    description: 'From anniversary florals to dessert surprises, we coordinate bespoke touches.'
  }
];

export function ExperienceInsights({ restaurants }: ExperienceInsightsProps) {
  const averageRating = (
    restaurants.reduce((acc, restaurant) => acc + restaurant.rating, 0) / restaurants.length
  ).toFixed(1);

  return (
    <section className="section" aria-labelledby="insights-title">
      <div className="container">
        <div className="glass-card" style={{ padding: '2.5rem' }}>
          <div className="inline-grid two-columns" style={{ alignItems: 'center', gap: '2rem' }}>
            <div>
              <div className="badge-outline">White-glove assurance</div>
              <h2 id="insights-title" className="section-title" style={{ marginTop: '1rem' }}>
                Every detail managed, from first toast to final course
              </h2>
              <p className="section-description">
                TableTime curates sought-after dining rooms, holds premium tables for members, and
                coordinates bespoke touches for your celebration.
              </p>
              <div className="grid" style={{ gap: '0.75rem' }}>
                {insights.map((insight) => (
                  <div key={insight.title} className="insight-card">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                    <span>
                      <strong>{insight.title}:</strong> {insight.description}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card" style={{ padding: '2rem', gap: '1rem', display: 'grid' }}>
              <div>
                <p style={{ margin: 0, color: 'rgba(248,250,252,0.6)', fontSize: '0.85rem' }}>
                  Guest satisfaction
                </p>
                <p
                  style={{
                    margin: 0,
                    fontSize: '2.5rem',
                    fontWeight: 700,
                    color: '#f8fafc'
                  }}
                >
                  {averageRating}/5
                </p>
                <p style={{ margin: 0, color: 'rgba(226,232,240,0.7)' }}>
                  Average rating across our curated collection.
                </p>
              </div>

              <div className="availability-card">
                <h3 style={{ margin: 0 }}>Tonight's open tables</h3>
                <div className="availability-grid">
                  {restaurants.slice(0, 3).map((restaurant) => (
                    <div key={restaurant.id} className="time-slot">
                      <strong>{restaurant.timeSlots[1]}</strong>
                      <div style={{ fontSize: '0.75rem', fontWeight: 400 }}>{restaurant.name}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
