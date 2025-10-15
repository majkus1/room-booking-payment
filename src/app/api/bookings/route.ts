import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { bookingFormSchema } from '@/schemas/bookingSchema';
import { sendBookingConfirmationEmail } from '@/lib/email';

/**
 * Next.js 15 API Route Handler
 * POST /api/bookings - Tworzy nową rezerwację
 * GET /api/bookings - Pobiera rezerwacje (dla zalogowanych użytkowników)
 */

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Walidacja danych wejściowych
    const validatedData = bookingFormSchema.parse(body);
    
    // Sprawdź czy pokój istnieje i pobierz cenę
    const room = await prisma.room.findUnique({
      where: { id: validatedData.roomId },
    });
    
    if (!room) {
      return NextResponse.json(
        { error: 'Pokój nie został znaleziony' },
        { status: 404 }
      );
    }
    
    // Oblicz totalPrice
    const checkIn = new Date(validatedData.checkIn);
    const checkOut = new Date(validatedData.checkOut);
    const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
    const totalPrice = nights * room.pricePerNight;
    
    console.log('Debug totalPrice:', { nights, pricePerNight: room.pricePerNight, totalPrice });
    
    // Utwórz rezerwację w bazie danych
    const booking = await prisma.booking.create({
      data: {
        roomId: validatedData.roomId,
        guestName: validatedData.guestName,
        guestEmail: validatedData.email,
        checkIn: checkIn,
        checkOut: checkOut,
        totalPrice: totalPrice,
        status: 'pending', // Domyślnie pending, zmieni się po płatności
      },
      include: {
        room: true, // Dołącz dane pokoju
      },
    });
    
    // Wyślij email z potwierdzeniem
    try {
      await sendBookingConfirmationEmail({
        guestName: booking.guestName,
        guestEmail: booking.guestEmail,
        roomName: booking.room.name,
        checkIn: booking.checkIn.toISOString(),
        checkOut: booking.checkOut.toISOString(),
        totalPrice: booking.totalPrice,
        nights: Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)),
        // Direct payment link for this specific booking
        paymentUrl: `${process.env.NEXT_PUBLIC_APP_URL}/api/payments/booking/${booking.id}`
      });
    } catch (emailError) {
      console.error('Błąd podczas wysyłania emaila:', emailError);
      // Nie przerywamy procesu - rezerwacja została utworzona
    }
    
    return NextResponse.json({
      success: true,
      booking: {
        id: booking.id,
        room: booking.room,
        guestName: booking.guestName,
        guestEmail: booking.guestEmail,
        checkIn: booking.checkIn,
        checkOut: booking.checkOut,
        totalPrice: booking.totalPrice,
        status: booking.status,
        createdAt: booking.createdAt,
      },
    });
    
  } catch (error) {
    console.error('Błąd podczas tworzenia rezerwacji:', error);
    
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Nieprawidłowe dane rezerwacji' },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: 'Błąd podczas tworzenia rezerwacji' },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');
    
    if (!email) {
      return NextResponse.json(
        { error: 'Email jest wymagany' },
        { status: 400 }
      );
    }
    
    // Pobierz rezerwacje dla danego emaila
    const bookings = await prisma.booking.findMany({
      where: {
        guestEmail: email,
      },
      include: {
        room: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
    
    return NextResponse.json({
      success: true,
      bookings: bookings.map(booking => ({
        id: booking.id,
        room: booking.room,
        guestName: booking.guestName,
        guestEmail: booking.guestEmail,
        checkIn: booking.checkIn,
        checkOut: booking.checkOut,
        totalPrice: booking.totalPrice,
        status: booking.status,
        createdAt: booking.createdAt,
      })),
    });
    
  } catch (error) {
    console.error('Błąd podczas pobierania rezerwacji:', error);
    return NextResponse.json(
      { error: 'Błąd podczas pobierania rezerwacji' },
      { status: 500 }
    );
  }
}
