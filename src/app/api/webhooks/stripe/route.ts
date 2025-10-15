import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { prisma } from '@/lib/prisma';
import { sendBookingConfirmationEmail, sendPaymentConfirmationEmail } from '@/lib/email';

/**
 * POST /api/webhooks/stripe
 * Webhook do obsługi powiadomień od Stripe
 */

export async function POST(request: Request) {
  try {
    const body = await request.text();
    const signature = request.headers.get('stripe-signature');
    
    if (!signature) {
      return NextResponse.json(
        { error: 'Brak podpisu Stripe' },
        { status: 400 }
      );
    }
    
    let event;
    
    if (!stripe) {
      return NextResponse.json(
        { error: 'Stripe nie jest skonfigurowany' },
        { status: 500 }
      );
    }

    try {
      event = stripe.webhooks.constructEvent(
        body,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET!
      );
    } catch (err) {
      console.error('Błąd weryfikacji webhook:', err);
      return NextResponse.json(
        { error: 'Nieprawidłowy podpis webhook' },
        { status: 400 }
      );
    }
    
    // Obsługa różnych typów eventów
    switch (event.type) {
      case 'checkout.session.completed':
        await handleCheckoutSessionCompleted(event.data.object);
        break;
      case 'payment_intent.succeeded':
        await handlePaymentSucceeded(event.data.object);
        break;
      case 'payment_intent.payment_failed':
        await handlePaymentFailed(event.data.object);
        break;
      default:
        console.log(`Nieobsługiwany typ eventu: ${event.type}`);
    }
    
    return NextResponse.json({ received: true });
    
  } catch (error) {
    console.error('Błąd webhook Stripe:', error);
    return NextResponse.json(
      { error: 'Błąd serwera' },
      { status: 500 }
    );
  }
}

async function handleCheckoutSessionCompleted(session: any) {
  try {
    const bookingId = session.metadata.bookingId;
    
    if (!bookingId) {
      console.error('Brak bookingId w metadata');
      return;
    }
    
    // Aktualizuj status rezerwacji
    const booking = await prisma.booking.update({
      where: { id: bookingId },
      data: { status: 'paid' },
      include: { room: true },
    });
    
    console.log(`Rezerwacja ${bookingId} została opłacona`);
    
    // TODO: Tutaj można dodać logikę do aktualizacji statusu w Zustand
    // Na razie status będzie aktualizowany po odświeżeniu strony
    
    // Wyślij dedykowany email z potwierdzeniem płatności
    await sendPaymentConfirmationEmail({
      guestName: booking.guestName,
      guestEmail: booking.guestEmail,
      roomName: booking.room.name,
      checkIn: booking.checkIn.toISOString(),
      checkOut: booking.checkOut.toISOString(),
      totalPrice: booking.totalPrice,
      nights: Math.ceil((booking.checkOut.getTime() - booking.checkIn.getTime()) / (1000 * 60 * 60 * 24)),
    });
    
  } catch (error) {
    console.error('Błąd podczas obsługi checkout.session.completed:', error);
  }
}

async function handlePaymentSucceeded(paymentIntent: any) {
  console.log('Płatność zakończona sukcesem:', paymentIntent.id);
}

async function handlePaymentFailed(paymentIntent: any) {
  console.log('Płatność nieudana:', paymentIntent.id);
}
