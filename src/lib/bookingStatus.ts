import { prisma } from '@/lib/prisma';

/**
 * Sprawdza status rezerwacji w bazie danych
 * i zwraca zaktualizowane dane
 */
export async function checkBookingStatus(bookingId: string) {
  try {
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { room: true },
    });

    if (!booking) {
      return null;
    }

    return {
      id: booking.id,
      roomId: booking.roomId,
      guestName: booking.guestName,
      email: booking.guestEmail,
      checkIn: booking.checkIn.toISOString(),
      checkOut: booking.checkOut.toISOString(),
      guests: 1, // Domyślna wartość, można dodać do schematu
      totalPrice: booking.totalPrice,
      status: booking.status as 'pending' | 'paid' | 'cancelled',
      createdAt: booking.createdAt.toISOString(),
    };
  } catch (error) {
    console.error('Błąd podczas sprawdzania statusu rezerwacji:', error);
    return null;
  }
}
