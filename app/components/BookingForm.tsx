'use client';

import { useTransition, useState } from 'react';
import type { Restaurant } from '../../lib/data/restaurants';

type BookingFormProps = {
  restaurants: Restaurant[];
  selectedRestaurantId?: string;
  onRestaurantChange: (id: string) => void;
};

type FormState = {
  guestName: string;
  email: string;
  phone: string;
  partySize: number;
  diningDate: string;
  diningTime: string;
  specialRequests: string;
};

const initialFormState: FormState = {
  guestName: '',
  email: '',
  phone: '',
  partySize: 2,
  diningDate: '',
  diningTime: '',
  specialRequests: ''
};

const validateForm = (state: FormState, hasRestaurant: boolean) => {
  if (!hasRestaurant) {
    return 'Please select a restaurant for your reservation.';
  }
  if (!state.guestName.trim()) {
    return 'Guest name is required.';
  }
  if (!state.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
    return 'Enter a valid email address.';
  }
  if (!state.phone.match(/^[0-9+\-()\s]{7,}$/)) {
    return 'Enter a valid contact number.';
  }
  if (!state.diningDate) {
    return 'Select a dining date.';
  }
  if (!state.diningTime) {
    return 'Select a dining time.';
  }
  if (state.partySize < 1 || state.partySize > 20) {
    return 'Party size must be between 1 and 20 guests.';
  }
  return null;
};

export function BookingForm({ restaurants, selectedRestaurantId, onRestaurantChange }: BookingFormProps) {
  const [formState, setFormState] = useState<FormState>(initialFormState);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const selectedRestaurant = restaurants.find((restaurant) => restaurant.id === selectedRestaurantId);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setMessage(null);

    const validationError = validateForm(formState, Boolean(selectedRestaurant));
    if (validationError) {
      setError(validationError);
      return;
    }

    startTransition(async () => {
      try {
        const response = await fetch('/api/bookings', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            ...formState,
            restaurantId: selectedRestaurantId
          })
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message ?? 'Unable to complete reservation.');
        }

        setMessage(
          `Reservation confirmed for ${data.booking.guestName} at ${selectedRestaurant?.name} on ${data.booking.diningDate} at ${data.booking.diningTime}.`
        );
        setFormState(initialFormState);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unexpected error.');
      }
    });
  };

  const today = new Date().toISOString().split('T')[0];

  const availableTimes = selectedRestaurant?.timeSlots ?? ['5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM'];

  return (
    <section className="booking-panel glass-card" aria-labelledby="booking-title">
      <div>
        <div className="badge-outline">Reserve</div>
        <h2 id="booking-title">Reserve your table</h2>
        <p style={{ color: 'rgba(226,232,240,0.75)', margin: '0 0 1.5rem' }}>
          Complete the form below to secure your reservation. Our concierge team will confirm within
          minutes.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="restaurant">Restaurant</label>
          <select
            id="restaurant"
            value={selectedRestaurantId ?? ''}
            onChange={(event) => onRestaurantChange(event.target.value)}
            required
          >
            <option value="" disabled>
              Choose a restaurant
            </option>
            {restaurants.map((restaurant) => (
              <option key={restaurant.id} value={restaurant.id}>
                {restaurant.name} — {restaurant.location}
              </option>
            ))}
          </select>
        </div>

        <div className="inline-grid two-columns">
          <div className="field">
            <label htmlFor="guestName">Guest name</label>
            <input
              id="guestName"
              name="guestName"
              value={formState.guestName}
              onChange={(event) => setFormState((prev) => ({ ...prev, guestName: event.target.value }))}
              placeholder="Jordan Martinez"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formState.email}
              onChange={(event) => setFormState((prev) => ({ ...prev, email: event.target.value }))}
              placeholder="you@example.com"
              required
            />
          </div>
        </div>

        <div className="inline-grid two-columns">
          <div className="field">
            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              name="phone"
              value={formState.phone}
              onChange={(event) => setFormState((prev) => ({ ...prev, phone: event.target.value }))}
              placeholder="(555) 012-3456"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="partySize">Party size</label>
            <input
              id="partySize"
              name="partySize"
              type="number"
              min={1}
              max={20}
              value={formState.partySize}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, partySize: Number(event.target.value) }))
              }
              required
            />
          </div>
        </div>

        <div className="inline-grid two-columns">
          <div className="field">
            <label htmlFor="diningDate">Dining date</label>
            <input
              id="diningDate"
              name="diningDate"
              type="date"
              min={today}
              value={formState.diningDate}
              onChange={(event) => setFormState((prev) => ({ ...prev, diningDate: event.target.value }))}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="diningTime">Preferred time</label>
            <select
              id="diningTime"
              name="diningTime"
              value={formState.diningTime}
              onChange={(event) => setFormState((prev) => ({ ...prev, diningTime: event.target.value }))}
              required
            >
              <option value="" disabled>
                Select a time
              </option>
              {availableTimes.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="field">
          <label htmlFor="specialRequests">Celebrations or requests</label>
          <textarea
            id="specialRequests"
            name="specialRequests"
            placeholder="Birthday surprise, allergies, seating preference..."
            value={formState.specialRequests}
            onChange={(event) =>
              setFormState((prev) => ({ ...prev, specialRequests: event.target.value }))
            }
          />
        </div>

        {error && <div className="error-message" role="alert">{error}</div>}
        {message && <div className="success-message" role="status">{message}</div>}

        <button className="submit-btn" type="submit" disabled={isPending}>
          {isPending ? 'Securing your table...' : 'Confirm reservation'}
        </button>
      </form>
    </section>
  );
}
