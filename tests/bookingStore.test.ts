import { addBooking, clearBookings, getAllBookings } from '../lib/bookingStore';
import { restaurants } from '../lib/data/restaurants';

describe('bookingStore', () => {
  beforeEach(() => {
    clearBookings();
  });

  it('adds a booking and assigns an id', () => {
    const booking = addBooking({
      restaurantId: restaurants[0].id,
      guestName: 'Test Guest',
      email: 'guest@example.com',
      phone: '(555) 000-0000',
      partySize: 2,
      diningDate: '2024-12-01',
      diningTime: '7:00 PM'
    });

    expect(booking.id).toMatch(/^bk_/);
    expect(getAllBookings()).toHaveLength(1);
    expect(getAllBookings()[0].guestName).toBe('Test Guest');
  });

  it('validates restaurant id', () => {
    expect(() =>
      addBooking({
        restaurantId: 'unknown',
        guestName: 'Guest',
        email: 'guest@example.com',
        phone: '(555) 000-0000',
        partySize: 2,
        diningDate: '2024-12-01',
        diningTime: '7:00 PM'
      })
    ).toThrow('Invalid restaurant selected.');
  });

  it('validates party size bounds', () => {
    expect(() =>
      addBooking({
        restaurantId: restaurants[0].id,
        guestName: 'Guest',
        email: 'guest@example.com',
        phone: '(555) 000-0000',
        partySize: 0,
        diningDate: '2024-12-01',
        diningTime: '7:00 PM'
      })
    ).toThrow('Party size must be between 1 and 20 guests.');
  });
});
