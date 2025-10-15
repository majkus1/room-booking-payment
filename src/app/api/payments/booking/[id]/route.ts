import { NextResponse } from 'next/server';
import { createCheckoutSession } from '@/lib/stripe';
import { prisma } from '@/lib/prisma';

/**
 * GET /api/payments/booking/[id]
 * Redirects directly to Stripe Checkout for specific booking
 */

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    // Get booking from database
    const booking = await prisma.booking.findUnique({
      where: { id },
      include: { room: true },
    });

    if (!booking) {
      return NextResponse.json(
        { error: 'Booking not found' },
        { status: 404 }
      );
    }

    if (booking.status === 'paid') {
      return NextResponse.json(
        { error: 'Booking has already been paid' },
        { status: 400 }
      );
    }

    // Create Checkout Session
    const result = await createCheckoutSession({
      bookingId: booking.id,
      roomName: booking.room.name,
      totalPrice: booking.totalPrice,
      guestName: booking.guestName,
      guestEmail: booking.guestEmail,
      checkIn: booking.checkIn.toISOString(),
      checkOut: booking.checkOut.toISOString(),
    });

    if (!result.success) {
      return NextResponse.json(
        { error: 'Error creating payment session' },
        { status: 500 }
      );
    }

    // Redirect to Stripe Checkout
    return NextResponse.redirect(result.url!);

  } catch (error) {
    console.error('Error processing payment:', error);
    return NextResponse.json(
      { error: 'Server error' },
      { status: 500 }
    );
  }
}
