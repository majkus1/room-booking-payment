import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { prisma } from '@/lib/prisma';
import { sendPaymentConfirmationEmail } from '@/lib/email';
import Stripe from 'stripe';

/**
 * POST /api/payments/webhook
 * Stripe webhook to handle successful payments
 */

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature');

  if (!signature) {
    return NextResponse.json({ error: 'No signature' }, { status: 400 });
  }

  if (!stripe) {
    return NextResponse.json({ error: 'Stripe not configured' }, { status: 500 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error('Webhook signature verification failed:', err);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  // Handle successful payment
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    const bookingId = session.metadata?.bookingId;

    if (!bookingId) {
      console.error('No booking ID in session metadata');
      return NextResponse.json({ error: 'No booking ID' }, { status: 400 });
    }

    try {
      // Update booking status in database
      const booking = await prisma.booking.update({
        where: { id: bookingId },
        data: { status: 'paid' },
        include: { room: true },
      });

      // Send payment confirmation email
      const checkIn = new Date(booking.checkIn);
      const checkOut = new Date(booking.checkOut);
      const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));

      await sendPaymentConfirmationEmail({
        guestName: booking.guestName,
        guestEmail: booking.guestEmail,
        roomName: booking.room.name,
        checkIn: booking.checkIn.toISOString(),
        checkOut: booking.checkOut.toISOString(),
        totalPrice: booking.totalPrice,
        nights: nights,
      });

      console.log(`Payment confirmed for booking ${bookingId}`);

    } catch (error) {
      console.error('Error updating booking status:', error);
      return NextResponse.json({ error: 'Database error' }, { status: 500 });
    }
  }

  return NextResponse.json({ received: true });
}
