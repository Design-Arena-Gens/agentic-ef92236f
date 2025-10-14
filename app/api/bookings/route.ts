import { NextRequest, NextResponse } from 'next/server';
import { addBooking, getBookingsByEmail } from '../../../lib/bookingStore';

const requiredFields = [
  'restaurantId',
  'guestName',
  'email',
  'phone',
  'partySize',
  'diningDate',
  'diningTime'
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { message: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    const booking = addBooking({
      restaurantId: String(body.restaurantId),
      guestName: String(body.guestName),
      email: String(body.email),
      phone: String(body.phone),
      partySize: Number(body.partySize),
      diningDate: String(body.diningDate),
      diningTime: String(body.diningTime),
      specialRequests: body.specialRequests ? String(body.specialRequests) : undefined
    });

    return NextResponse.json({ booking });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to create booking.';
    return NextResponse.json({ message }, { status: 400 });
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get('email');

  if (!email) {
    return NextResponse.json({ message: 'Email query parameter is required.' }, { status: 400 });
  }

  const bookings = getBookingsByEmail(email);
  return NextResponse.json({ bookings });
}
