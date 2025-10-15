import { NextResponse } from 'next/server';
import { createCheckoutSession } from '@/lib/stripe';
import { prisma } from '@/lib/prisma';

/**
 * POST /api/payments/create-checkout-session
 * Tworzy Stripe Checkout Session dla rezerwacji
 */

export async function POST(request: Request) {
  try {
    console.log('🔍 Starting payment session creation...');
    const { bookingId } = await request.json();
    console.log('📋 Booking ID:', bookingId);
    
    if (!bookingId) {
      return NextResponse.json(
        { error: 'Booking ID jest wymagany' },
        { status: 400 }
      );
    }
    
    // Pobierz rezerwację z bazy danych
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { room: true },
    });
    
    if (!booking) {
      return NextResponse.json(
        { error: 'Rezerwacja nie została znaleziona' },
        { status: 404 }
      );
    }
    
    if (booking.status === 'paid') {
      return NextResponse.json(
        { error: 'Rezerwacja została już opłacona' },
        { status: 400 }
      );
    }
    
    // Utwórz Checkout Session
    console.log('💳 Creating Stripe checkout session...');
    console.log('📊 Booking data:', {
      bookingId: booking.id,
      roomName: booking.room.name,
      totalPrice: booking.totalPrice,
      guestName: booking.guestName,
      guestEmail: booking.guestEmail,
    });
    
    const result = await createCheckoutSession({
      bookingId: booking.id,
      roomName: booking.room.name,
      totalPrice: booking.totalPrice,
      guestName: booking.guestName,
      guestEmail: booking.guestEmail,
      checkIn: booking.checkIn.toISOString(),
      checkOut: booking.checkOut.toISOString(),
    });
    
    console.log('✅ Stripe result:', result);
    
    if (!result.success) {
      return NextResponse.json(
        { error: 'Błąd podczas tworzenia sesji płatności' },
        { status: 500 }
      );
    }
    
    return NextResponse.json({
      success: true,
      sessionId: result.sessionId,
      url: result.url,
    });
    
  } catch (error) {
    console.error('Błąd podczas tworzenia Checkout Session:', error);
    return NextResponse.json(
      { error: 'Błąd serwera' },
      { status: 500 }
    );
  }
}
